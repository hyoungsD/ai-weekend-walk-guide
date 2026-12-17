// 날짜 유틸: 모든 "오늘" 계산은 Asia/Seoul 기준 "YYYY-MM-DD" 문자열로 비교한다 (기획서 6장).

export const SEOUL_TIME_ZONE = 'Asia/Seoul';
/** Open-Meteo 예보 범위: 오늘부터 15일 뒤까지 (양 끝 포함) */
export const FORECAST_RANGE_DAYS = 15;

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

/** 예보 범위 판별 결과 */
export type ForecastRange = 'past' | 'in-range' | 'too-far';

/** 서울 기준 오늘 날짜를 "YYYY-MM-DD"로 반환한다. */
export function getSeoulToday(now: Date = new Date()): string {
  // en-CA 형식은 "YYYY-MM-DD"로 나온다.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SEOUL_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** "YYYY-MM-DD" 문자열을 UTC 자정 Date로 바꾼다. 시간대 영향 없이 날짜 계산만 하기 위함. */
function toUtcDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/** 날짜 문자열에 일수를 더한 "YYYY-MM-DD"를 반환한다. */
export function addDays(date: string, days: number): string {
  const d = toUtcDate(date);
  d.setUTCDate(d.getUTCDate() + days);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

/** 요일 한 글자 (예: "토") */
export function getWeekday(date: string): string {
  return WEEKDAYS[toUtcDate(date).getUTCDay()];
}

/** 목록·상세용 날짜 표기: "2026.12.19 (토)" */
export function formatDateWithWeekday(date: string): string {
  return `${date.replaceAll('-', '.')} (${getWeekday(date)})`;
}

/** 날씨 카드용 짧은 날짜 표기: "12월 19일 (토)" */
export function formatMonthDay(date: string): string {
  const d = toUtcDate(date);
  return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${getWeekday(date)})`;
}

/** 시간 범위 표기: "08:00 – 09:30" */
export function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`;
}

/** 오늘 포함 이후 날짜인지 (예정 탭 기준) */
export function isUpcoming(date: string, today: string): boolean {
  return date >= today;
}

/** 산책 날짜가 예보 범위 안인지 판별한다. 지난 날짜와 15일 초과 날짜는 API를 호출하지 않는다. */
export function getForecastRange(date: string, today: string): ForecastRange {
  if (date < today) return 'past';
  if (date > addDays(today, FORECAST_RANGE_DAYS)) return 'too-far';
  return 'in-range';
}
