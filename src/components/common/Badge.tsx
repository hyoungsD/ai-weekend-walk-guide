import type { ReactNode } from 'react';

export type BadgeVariant = 'easy' | 'normal' | 'hard' | 'cancel';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
