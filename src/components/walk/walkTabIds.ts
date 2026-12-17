// 탭 버튼과 탭 패널을 aria-controls / aria-labelledby로 잇는 id
export type WalkTabKey = 'upcoming' | 'past';

export function tabId(key: WalkTabKey): string {
  return `tab-${key}`;
}

export function panelId(key: WalkTabKey): string {
  return `panel-${key}`;
}
