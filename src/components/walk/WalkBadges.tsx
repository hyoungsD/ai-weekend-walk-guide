import type { Walk, WalkDifficulty } from '../../types/walk';
import { Badge, type BadgeVariant } from '../common/Badge';

const DIFFICULTY_VARIANT: Record<WalkDifficulty, BadgeVariant> = {
  쉬움: 'easy',
  보통: 'normal',
  어려움: 'hard',
};

interface WalkBadgesProps {
  walk: Walk;
}

/** 취소 배지(취소된 모임만) + 난이도 배지 */
export function WalkBadges({ walk }: WalkBadgesProps) {
  return (
    <div className="badges">
      {walk.status === '취소' && <Badge variant="cancel">취소</Badge>}
      <Badge variant={DIFFICULTY_VARIANT[walk.difficulty]}>{walk.difficulty}</Badge>
    </div>
  );
}
