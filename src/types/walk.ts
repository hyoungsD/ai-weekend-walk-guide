// 모임 데이터 타입 (기획서 8.1절 기준)
// 예정/지난 구분은 날짜로 자동 계산하므로 status는 취소 여부만 나타낸다.
export type WalkStatus = '정상' | '취소';
export type WalkDifficulty = '쉬움' | '보통' | '어려움';

export interface WalkPlace {
  /** 집결지 이름 (예: "청계천 오간수교 앞") */
  name: string;
  /** 도로명 주소 */
  address: string;
  /** 위도 (WGS84) */
  lat: number;
  /** 경도 (WGS84) */
  lon: number;
}

export interface WalkHost {
  /** 운영자 이름 또는 닉네임 */
  name: string;
  /** 공개 연락 안내 (예: "오픈채팅 '주말동네산책' 검색") */
  contact: string;
}

export interface WalkImage {
  /** public/images/ 경로 */
  src: string;
  /** 의미 있는 대체 텍스트 */
  alt: string;
}

export interface Walk {
  /** URL 고유 슬러그 (예: "2026-12-19-cheonggyecheon") */
  id: string;
  title: string;
  /** "YYYY-MM-DD" */
  date: string;
  /** "HH:mm" */
  startTime: string;
  /** "HH:mm" */
  endTime: string;
  neighborhood: string;
  place: WalkPlace;
  courseDescription: string;
  distanceKm: number;
  durationMinutes: number;
  difficulty: WalkDifficulty;
  bring: string[];
  host: WalkHost;
  notes?: string;
  image: WalkImage;
  /** 기본 '정상', 취소 시 '취소' */
  status: WalkStatus;
}
