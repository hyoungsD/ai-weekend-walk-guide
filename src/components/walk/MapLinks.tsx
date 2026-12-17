import type { WalkPlace } from '../../types/walk';
import { getKakaoMapUrl, getNaverMapUrl } from '../../utils/mapLinks';
import { Icon } from '../common/Icon';

interface MapLinksProps {
  place: WalkPlace;
}

interface MapLinkItem {
  key: 'kakao' | 'naver';
  label: string;
  href: string;
}

/** 카카오맵·네이버지도 외부 링크 (새 탭) */
export function MapLinks({ place }: MapLinksProps) {
  const items: MapLinkItem[] = [
    { key: 'kakao', label: '카카오맵에서 보기', href: getKakaoMapUrl(place) },
    { key: 'naver', label: '네이버지도에서 보기', href: getNaverMapUrl(place) },
  ];
  return (
    <div className="map-links">
      {items.map((item) => (
        <a
          key={item.key}
          className={`map-link map-link--${item.key}`}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="pin" />
          <span className="map-link__text">{item.label}</span>
          <span className="map-link__ext">
            새 탭
            <Icon name="ext" />
          </span>
        </a>
      ))}
    </div>
  );
}
