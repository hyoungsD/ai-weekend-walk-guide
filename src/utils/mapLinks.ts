import type { WalkPlace } from '../types/walk';

// 외부 지도 링크 (지도 SDK 없이 새 탭으로 연다, 기획서 8.3절)

/** 카카오맵: 장소 이름과 좌표로 핀을 찍은 지도 */
export function getKakaoMapUrl(place: WalkPlace): string {
  return `https://map.kakao.com/link/map/${encodeURIComponent(place.name)},${place.lat},${place.lon}`;
}

/** 네이버지도: 도로명 주소 검색 결과 */
export function getNaverMapUrl(place: WalkPlace): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(place.address)}`;
}
