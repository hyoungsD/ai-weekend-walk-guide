import type { Walk } from '../types/walk';
import { isUpcoming } from './date';

// 목록·홈에서 쓰는 모임 분류 규칙 (기획서 6장). 모두 순수 함수.

export interface WalkTabs {
  /** 오늘 이후(오늘 포함), 가까운 날짜순. 취소 모임 포함 */
  upcoming: Walk[];
  /** 오늘 이전, 최근 날짜순. 취소 모임 포함 */
  past: Walk[];
}

function byDateThenTime(a: Walk, b: Walk): number {
  return a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime);
}

/** 예정 / 지난 모임 탭으로 나누고 정렬한다. */
export function splitWalksByTab(walks: Walk[], today: string): WalkTabs {
  const sorted = [...walks].sort(byDateThenTime);
  return {
    upcoming: sorted.filter((walk) => isUpcoming(walk.date, today)),
    past: sorted.filter((walk) => !isUpcoming(walk.date, today)).reverse(),
  };
}

/** 홈 하이라이트: 오늘 이후 가장 가까운 날짜의 취소되지 않은 모임 (같은 날짜면 모두). */
export function getHighlightWalks(walks: Walk[], today: string): Walk[] {
  const candidates = walks
    .filter((walk) => walk.status !== '취소' && isUpcoming(walk.date, today))
    .sort(byDateThenTime);
  if (candidates.length === 0) return [];
  const nearestDate = candidates[0].date;
  return candidates.filter((walk) => walk.date === nearestDate);
}
