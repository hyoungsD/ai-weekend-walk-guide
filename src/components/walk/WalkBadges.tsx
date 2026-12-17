import type { Walk, WalkDifficulty } from '../../types/walk';
import { Badge, type BadgeVariant } from '../common/Badge';

const DIFFICULTY_VARIANT: Record<WalkDifficulty, BadgeVariant> = {
  쉬움: 'easy',
  보통: 'normal',
  어려움: 'hard',
};

interface WalkBadgesProps {
  walk: Walk;
  /** 홈 하이라이트에서만 넘기는 D-day 칩 문구 (예: "D-4", "오늘") */
  ddayLabel?: string;
}

/**
 * D-day 칩(하이라이트만) + 취소 배지(취소된 모임만) + 난이도 배지.
 * 카드·하이라이트에서는 코드상 제목 뒤에 두고, CSS order로 화면에서만 제목 위에 보인다.
 */
export function WalkBadges({ walk, ddayLabel }: WalkBadgesProps) {
  return (
    <div className="badges">
      {ddayLabel && <Badge variant="dday">{ddayLabel}</Badge>}
      {walk.status === '취소' && <Badge variant="cancel">취소</Badge>}
      <Badge variant={DIFFICULTY_VARIANT[walk.difficulty]}>{walk.difficulty}</Badge>
    </div>
  );
}
