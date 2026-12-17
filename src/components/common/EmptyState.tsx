import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  /** 제목 태그. 페이지의 주 제목이면 h1, 섹션 안이면 h3 */
  headingLevel?: 'h1' | 'h2' | 'h3';
  /** 버튼·링크 자리 */
  action?: ReactNode;
}

export function EmptyState({ title, description, headingLevel = 'h3', action }: EmptyStateProps) {
  const Heading = headingLevel;
  return (
    <div className="empty">
      <Heading className="empty__title">{title}</Heading>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
