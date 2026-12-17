import type { ReactNode } from 'react';

/** dday: 홈 하이라이트의 D-day 칩 (주황 강조색) */
export type BadgeVariant = 'easy' | 'normal' | 'hard' | 'cancel' | 'dday';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
