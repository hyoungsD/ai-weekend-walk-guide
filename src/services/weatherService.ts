import { getForecastRange, getSeoulToday, SEOUL_TIME_ZONE } from '../utils/date';
import { getWeatherCodeInfo, type WeatherIconName } from './weatherCodes';

// Open-Meteo 날씨 API 연동 (기획서 8.4절). 키 없이 쓴다.
// 이 함수는 예외를 던지지 않고 항상 WeatherResult를 반환한다.

export type { WeatherIconName } from './weatherCodes';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
/** 이 시간 안에 응답이 없으면 요청을 끊고 오류로 처리한다. */
export const WEATHER_TIMEOUT_MS = 5000;

export interface DailyWeather {
  date: string;
  weatherCode: number;
  /** 한국어 상태 */
  label: string;
  icon: WeatherIconName;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number | null;
}

export type WeatherErrorReason = 'timeout' | 'network' | 'http' | 'invalid-response';

export type WeatherResult =
  | { kind: 'ok'; data: DailyWeather }
  | { kind: 'out-of-range'; reason: 'past' | 'too-far' }
  | { kind: 'error'; reason: WeatherErrorReason; message: string }
  // 호출한 쪽(화면 이탈, 의존 값 변경, StrictMode 재실행)이 취소한 경우. 오류가 아니므로 화면에 반영하지 않는다.
  | { kind: 'aborted' };

export interface WeatherRequest {
  lat: number;
  lon: number;
  /** "YYYY-MM-DD" */
  date: string;
}

interface OpenMeteoDaily {
  time?: unknown;
  weather_code?: unknown;
  temperature_2m_max?: unknown;
  temperature_2m_min?: unknown;
  precipitation_probability_max?: unknown;
}

function buildUrl({ lat, lon, date }: WeatherRequest): string {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: SEOUL_TIME_ZONE,
    start_date: date,
    end_date: date,
  });
  return `${FORECAST_URL}?${params.toString()}`;
}

function firstNumber(value: unknown): number | null {
  if (!Array.isArray(value)) return null;
  const first: unknown = value[0];
  return typeof first === 'number' && Number.isFinite(first) ? first : null;
}

/** 응답 JSON에서 하루치 날씨를 꺼낸다. 필수 값이 빠지면 null. */
function parseDaily(json: unknown, date: string): DailyWeather | null {
  if (typeof json !== 'object' || json === null) return null;
  const daily = (json as { daily?: OpenMeteoDaily }).daily;
  if (typeof daily !== 'object' || daily === null) return null;

  const weatherCode = firstNumber(daily.weather_code);
  const tempMax = firstNumber(daily.temperature_2m_max);
  const tempMin = firstNumber(daily.temperature_2m_min);
  if (weatherCode === null || tempMax === null || tempMin === null) return null;

  const { label, icon } = getWeatherCodeInfo(weatherCode);
  return {
    date,
    weatherCode,
    label,
    icon,
    tempMax: Math.round(tempMax),
    tempMin: Math.round(tempMin),
    // 강수확률은 비어 있을 수 있다 (화면에서 "정보 없음").
    precipitationProbability: firstNumber(daily.precipitation_probability_max),
  };
}

function errorResult(reason: WeatherErrorReason, message: string): WeatherResult {
  return { kind: 'error', reason, message };
}

/**
 * 산책 날짜 하루의 예보를 가져온다.
 * - 지난 날짜, 오늘+15일 초과 날짜는 요청하지 않고 out-of-range를 반환한다.
 * - 5초 타임아웃, 네트워크·HTTP·응답 형식 오류는 모두 kind: 'error'로 반환한다.
 * - signal을 넘기면 화면을 떠날 때 요청을 취소할 수 있다. 이때는 kind: 'aborted'를 반환한다.
 */
export async function fetchDailyWeather(
  request: WeatherRequest,
  signal?: AbortSignal,
): Promise<WeatherResult> {
  const range = getForecastRange(request.date, getSeoulToday());
  if (range !== 'in-range') return { kind: 'out-of-range', reason: range };
  // 이미 취소된 signal에는 abort 이벤트가 다시 오지 않으므로 먼저 확인한다.
  if (signal?.aborted) return { kind: 'aborted' };

  // 타임아웃과 호출자 취소를 한 컨트롤러로 묶고, 누가 끊었는지는 플래그·signal로 구분한다.
  // (AbortSignal.any는 구형 Safari 미지원이라 쓰지 않는다. abort(reason)의 사유 값과도 무관하게 동작한다.)
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, WEATHER_TIMEOUT_MS);
  const onOuterAbort = (): void => controller.abort();
  signal?.addEventListener('abort', onOuterAbort, { once: true });

  try {
    const response = await fetch(buildUrl(request), { signal: controller.signal });
    if (!response.ok) {
      return errorResult('http', `날씨 서버 응답 오류 (HTTP ${response.status})`);
    }
    const json: unknown = await response.json();
    const data = parseDaily(json, request.date);
    if (!data) return errorResult('invalid-response', '날씨 응답 형식이 올바르지 않습니다.');
    return { kind: 'ok', data };
  } catch (error) {
    // 호출자 취소를 먼저 본다. 타임아웃과 겹쳐도 이미 떠난 화면이므로 조용히 끝낸다.
    if (signal?.aborted) return { kind: 'aborted' };
    if (timedOut) return errorResult('timeout', '날씨 요청이 5초 안에 끝나지 않았습니다.');
    if (error instanceof SyntaxError) {
      return errorResult('invalid-response', '날씨 응답을 읽을 수 없습니다.');
    }
    return errorResult('network', '네트워크 오류로 날씨를 불러오지 못했습니다.');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onOuterAbort);
  }
}
