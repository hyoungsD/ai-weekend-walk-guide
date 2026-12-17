import { Link } from 'react-router-dom';
import type { Walk } from '../../types/walk';
import { formatDateWithWeekday, formatTimeRange } from '../../utils/date';
import { Icon } from '../common/Icon';
import { SafeImage } from '../common/SafeImage';
import { WalkBadges } from './WalkBadges';

interface WalkCardProps {
  walk: Walk;
}

/** 목록 카드. 제목 링크가 카드 전체를 덮어 카드 어디를 눌러도 상세로 간다. */
export function WalkCard({ walk }: WalkCardProps) {
  const cancelled = walk.status === '취소';
  return (
    <article className={cancelled ? 'card card--cancelled' : 'card'}>
      <SafeImage src={walk.image.src} alt={walk.image.alt} muted={cancelled} />
      <div className="card__body">
        <h2 className="card__title">
          <Link to={`/walks/${walk.id}`}>{walk.title}</Link>
        </h2>
        {/* 제목을 배지보다 먼저 두어 화면 낭독기가 제목부터 읽는다. 화면 배치는 CSS order */}
        <WalkBadges walk={walk} />
        <p className="card__date">
          <time dateTime={walk.date}>{formatDateWithWeekday(walk.date)}</time>{' '}
          <span className="nowrap">· {formatTimeRange(walk.startTime, walk.endTime)}</span>
        </p>
        <p className="card__place">
          <Icon name="pin" />
          {walk.place.name}
        </p>
        <p className="card__meta">
          {walk.distanceKm.toFixed(1)}km · 약 {walk.durationMinutes}분
        </p>
      </div>
    </article>
  );
}
