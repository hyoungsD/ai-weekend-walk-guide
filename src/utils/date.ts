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

/** 화면 공통 날짜 표기 (카드, 하이라이트, 상세, 날씨 예보): "2026.12.19 (토)" */
export function formatDateWithWeekday(date: string): string {
  return `${date.replaceAll('-', '.')} (${getWeekday(date)})`;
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

/** 오늘부터 산책 날짜까지 남은 일수. 당일은 0, 지난 날짜는 음수. */
export function getDaysUntil(date: string, today: string): number {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  return Math.round((toUtcDate(date).getTime() - toUtcDate(today).getTime()) / MS_PER_DAY);
}

/** 홈 하이라이트 D-day 칩 문구: 당일은 "오늘", 그 외는 "D-N" (기획서 6장 5번). */
export function formatDday(date: string, today: string): string {
  const days = getDaysUntil(date, today);
  return days === 0 ? '오늘' : `D-${days}`;
}

/**
 * 산책 날짜가 오늘이 속한 주(월~일)의 토요일 또는 일요일인지 판별한다 (기획서 6장 5번).
 * 이미 지난 토요일(오늘이 일요일인 경우)은 이번 주말로 보지 않는다.
 */
export function isThisWeekend(date: string, today: string): boolean {
  if (date < today) return false;
  // getUTCDay: 일 0 ~ 토 6 → 월요일 시작 순번(월 0 ~ 일 6)으로 바꾼다.
  const mondayIndex = (toUtcDate(today).getUTCDay() + 6) % 7;
  const sunday = addDays(today, 6 - mondayIndex);
  const saturday = addDays(sunday, -1);
  return date === saturday || date === sunday;
}
