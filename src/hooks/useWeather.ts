import { useCallback, useEffect, useState } from 'react';
import type { Walk } from '../types/walk';
import { getForecastRange, getSeoulToday } from '../utils/date';
import { fetchDailyWeather, type DailyWeather, type WeatherErrorReason } from '../services/weatherService';

// 상세 페이지 날씨 카드의 화면 상태 (기획서 9장)
export type WeatherState =
  | { status: 'hidden' } // 취소된 모임: 카드 자체를 숨김, API 호출 안 함
  | { status: 'past' } // 지난 모임: API 호출 안 함
  | { status: 'too-far' } // 오늘+15일 초과: API 호출 안 함, "예보 준비 중"
  | { status: 'loading' }
  | { status: 'ok'; data: DailyWeather }
  | { status: 'error'; reason: WeatherErrorReason };

export interface UseWeatherResult {
  state: WeatherState;
  /** 오류 뒤 다시 요청한다. 호출 대상이 아닌 모임에서는 아무 일도 하지 않는다. */
  retry: () => void;
}

type FetchState = { key: string; state: WeatherState };

/** API를 부르지 않고 바로 정해지는 상태. 호출 대상이면 null. */
function getStaticState(walk: Walk, today: string): WeatherState | null {
  if (walk.status === '취소') return { status: 'hidden' };
  const range = getForecastRange(walk.date, today);
  if (range === 'past') return { status: 'past' };
  if (range === 'too-far') return { status: 'too-far' };
  return null;
}

export function useWeather(walk: Walk): UseWeatherResult {
  const today = getSeoulToday();
  const staticState = getStaticState(walk, today);
  const shouldFetch = staticState === null;
  const { lat, lon } = walk.place;
  const { date } = walk;

  const [attempt, setAttempt] = useState(0);
  const [fetched, setFetched] = useState<FetchState | null>(null);
  const requestKey = `${lat},${lon},${date},${attempt}`;

  useEffect(() => {
    if (!shouldFetch) return;
    const controller = new AbortController();
    fetchDailyWeather({ lat, lon, date }, controller.signal).then((result) => {
      // cleanup으로 취소된 요청은 결과를 버린다. StrictMode에서 먼저 취소된 첫 요청도 여기서 걸러진다.
      if (controller.signal.aborted || result.kind === 'aborted') return;
      let state: WeatherState;
      if (result.kind === 'ok') state = { status: 'ok', data: result.data };
      else if (result.kind === 'error') state = { status: 'error', reason: result.reason };
      else state = { status: result.reason };
      setFetched({ key: requestKey, state });
    });
    return () => controller.abort();
    // walk 객체가 아닌 원시값에만 의존해 객체가 새로 만들어져도 재요청·재취소가 반복되지 않는다.
    // requestKey에 attempt가 들어 있어 '다시 시도'를 누르면 이 값이 바뀌며 재요청된다.
  }, [shouldFetch, lat, lon, date, requestKey]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (staticState) return { state: staticState, retry };
  // 현재 요청의 결과가 아직 없으면 로딩 (다시 시도를 누른 직후 포함)
  const state = fetched?.key === requestKey ? fetched.state : { status: 'loading' as const };
  return { state, retry };
}
