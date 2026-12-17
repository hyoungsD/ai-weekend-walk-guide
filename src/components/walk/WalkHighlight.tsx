import { Link } from 'react-router-dom';
import type { Walk } from '../../types/walk';
import { formatDateWithWeekday, formatTimeRange } from '../../utils/date';
import { Icon } from '../common/Icon';
import { SafeImage } from '../common/SafeImage';
import { WalkBadges } from './WalkBadges';

interface WalkHighlightProps {
  walk: Walk;
}

/** 홈 "이번 주말 모임" 카드 */
export function WalkHighlight({ walk }: WalkHighlightProps) {
  return (
    <article className="highlight">
      <SafeImage src={walk.image.src} alt={walk.image.alt} />
      <div className="highlight__body">
        <WalkBadges walk={walk} />
        <h3 className="highlight__title">{walk.title}</h3>
        <dl className="facts">
          <div>
            <dt>날짜</dt>
            <dd>
              <time dateTime={walk.date}>{formatDateWithWeekday(walk.date)}</time>
            </dd>
          </div>
          <div>
            <dt>시간</dt>
            <dd className="nowrap">{formatTimeRange(walk.startTime, walk.endTime)}</dd>
          </div>
          <div>
            <dt>집결지</dt>
            <dd>{walk.place.name}</dd>
          </div>
          <div>
            <dt>거리</dt>
            <dd>{walk.distanceKm.toFixed(1)}km</dd>
          </div>
        </dl>
        <Link className="btn btn--primary" to={`/walks/${walk.id}`}>
          자세히 보기 <Icon name="arrow" />
          <span className="visually-hidden">: {walk.title}</span>
        </Link>
      </div>
    </article>
  );
}
