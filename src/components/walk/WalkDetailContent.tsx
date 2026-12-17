import { Link } from 'react-router-dom';
import { useWeather } from '../../hooks/useWeather';
import type { Walk } from '../../types/walk';
import { formatDateWithWeekday, formatTimeRange } from '../../utils/date';
import { Icon } from '../common/Icon';
import { SafeImage } from '../common/SafeImage';
import { PlacePanel } from './PlacePanel';
import { WalkBadges } from './WalkBadges';
import { WeatherCard } from './WeatherCard';

interface WalkDetailContentProps {
  walk: Walk;
}

/** 상세 본문. 일정·집결지·지도 링크는 날씨 상태와 상관없이 항상 그린다. */
export function WalkDetailContent({ walk }: WalkDetailContentProps) {
  const { state: weather, retry } = useWeather(walk);
  const cancelled = walk.status === '취소';
  const asideClass = cancelled ? 'detail__aside detail__aside--single' : 'detail__aside';

  return (
    <div className="detail">
      <article className="detail__info">
        {cancelled && (
          <div className="banner" role="status">
            <Icon name="alert" />
            <div>
              <strong>이 모임은 취소되었습니다.</strong>
              <p>
                다른 예정 모임은 <Link to="/walks">모임 목록</Link>에서 확인할 수 있어요.
              </p>
            </div>
          </div>
        )}
        <SafeImage src={walk.image.src} alt={walk.image.alt} muted={cancelled} />
        <WalkBadges walk={walk} />
        <h1>{walk.title}</h1>
        <dl className="facts facts--wide">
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
            <dt>거리</dt>
            <dd>{walk.distanceKm.toFixed(1)}km</dd>
          </div>
          <div>
            <dt>예상 소요 시간</dt>
            <dd>약 {walk.durationMinutes}분</dd>
          </div>
        </dl>
      </article>

      <aside className={asideClass} aria-label={cancelled ? '집결지' : '날씨와 집결지'}>
        <WeatherCard date={walk.date} state={weather} onRetry={retry} />
        <PlacePanel place={walk.place} />
      </aside>

      <section className="detail__course" aria-labelledby="course-title">
        <h2 id="course-title">코스와 준비물</h2>
        <p>{walk.courseDescription}</p>
        <h3 className="subhead">준비물</h3>
        <ul className="bring">
          {walk.bring.map((item) => (
            <li key={item}>
              <Icon name="check" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="detail__contact" aria-labelledby="contact-title">
        <h2 id="contact-title">문의와 유의사항</h2>
        <dl className="facts">
          <div>
            <dt>운영자</dt>
            <dd>{walk.host.name}</dd>
          </div>
          <div>
            <dt>연락 방법</dt>
            <dd>{walk.host.contact}</dd>
          </div>
        </dl>
        {walk.notes && <p className="note">{walk.notes}</p>}
      </section>
    </div>
  );
}
