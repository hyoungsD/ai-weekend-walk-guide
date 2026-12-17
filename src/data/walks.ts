import type { Walk } from '../types/walk';

/*
 * 운영자 편집용 모임 데이터.
 * - 새 모임은 배열에 항목을 추가하면 돼요. id는 URL에 쓰이니 겹치지 않게 지어 주세요.
 * - 모임이 취소되면 status만 '취소'로 바꿔 주세요. 예정/지난 구분은 날짜로 자동 계산돼요.
 * - 날짜는 "YYYY-MM-DD", 시간은 "HH:mm" 형식이에요.
 *
 * 샘플 5건 (2026-12-17 기준): 이번 주말 정상, 이번 주말 취소, 다음 주 정상,
 * 17일 뒤 정상(예보 범위 밖), 지난 모임.
 */
const HOST = {
  name: '산책지기 해랑',
  contact: "카카오톡 오픈채팅 '주말동네산책' 검색",
};

const WEATHER_NOTE =
  '비나 눈이 많이 오면 전날 저녁 8시까지 오픈채팅에 공지해요. 반려견과 함께 오실 때는 목줄을 꼭 채워 주세요.';

export const walks: Walk[] = [
  {
    id: '2026-12-19-cheonggyecheon',
    title: '청계천 아침 물길 산책',
    date: '2026-12-19',
    startTime: '08:00',
    endTime: '09:30',
    neighborhood: '중구',
    place: {
      name: '청계천 오간수교 앞',
      address: '서울 중구 을지로6가 청계천 오간수교',
      lat: 37.5697,
      lon: 127.0073,
    },
    courseDescription:
      '오간수교에서 출발해 청계천 물길을 따라 서쪽으로 걷고, 청계광장에서 마무리해요. 계단이 거의 없는 평지 산책로라 처음 오시는 분도 편하게 걸을 수 있어요.',
    distanceKm: 3.2,
    durationMinutes: 90,
    difficulty: '쉬움',
    bring: ['편한 운동화', '따뜻한 겉옷과 장갑', '물 한 병', '개인 컵 (선택)'],
    host: HOST,
    notes: WEATHER_NOTE,
    image: {
      src: '/images/cheonggyecheon.svg',
      alt: '청계천 물길을 따라 이어진 아침 산책로 그림',
    },
    status: '정상',
  },
  {
    id: '2026-12-20-seoulforest',
    title: '서울숲 겨울 숲길 걷기',
    date: '2026-12-20',
    startTime: '08:30',
    endTime: '10:30',
    neighborhood: '성동구',
    place: {
      name: '서울숲 2번 출입구',
      address: '서울 성동구 뚝섬로 273',
      lat: 37.5444,
      lon: 127.0374,
    },
    courseDescription:
      '2번 출입구에서 모여 사슴 방사장과 호수 둘레를 지나 숲길을 한 바퀴 돌아요. 흙길 구간이 있어 미끄럽지 않은 신발을 신어 주세요.',
    distanceKm: 4.5,
    durationMinutes: 120,
    difficulty: '보통',
    bring: ['미끄럼 방지 운동화', '목도리와 장갑', '물 한 병'],
    host: HOST,
    notes: WEATHER_NOTE,
    image: { src: '/images/seoulforest.svg', alt: '나무가 빽빽한 겨울 숲길 그림' },
    status: '취소',
  },
  {
    id: '2026-12-26-namsan',
    title: '남산 북측순환로 아침 산책',
    date: '2026-12-26',
    startTime: '07:30',
    endTime: '09:30',
    neighborhood: '중구',
    place: {
      name: '남산 북측순환로 입구',
      address: '서울 중구 소파로 46',
      lat: 37.5563,
      lon: 126.9837,
    },
    courseDescription:
      '차가 다니지 않는 북측순환로를 따라 완만한 오르막을 걸어요. 중간 쉼터에서 한 번 쉬고 국립극장 방향으로 내려와 마무리해요.',
    distanceKm: 5.8,
    durationMinutes: 120,
    difficulty: '보통',
    bring: ['편한 운동화', '따뜻한 겉옷', '물 한 병', '간단한 간식'],
    host: HOST,
    notes: WEATHER_NOTE,
    image: { src: '/images/namsan.svg', alt: '완만한 언덕을 따라 오르는 남산 순환로 그림' },
    status: '정상',
  },
  {
    id: '2027-01-03-seokchon',
    title: '석촌호수 한 바퀴',
    date: '2027-01-03',
    startTime: '09:00',
    endTime: '10:30',
    neighborhood: '송파구',
    place: {
      name: '석촌호수 동호 입구',
      address: '서울 송파구 잠실동 47',
      lat: 37.5094,
      lon: 127.1047,
    },
    courseDescription:
      '동호 입구에서 출발해 동호와 서호를 차례로 한 바퀴씩 걸어요. 산책로가 넓고 평평해서 천천히 이야기 나누며 걷기 좋아요.',
    distanceKm: 2.5,
    durationMinutes: 70,
    difficulty: '쉬움',
    bring: ['편한 운동화', '따뜻한 겉옷', '물 한 병'],
    host: HOST,
    image: { src: '/images/seokchon.svg', alt: '잔잔한 호수 둘레를 걷는 산책로 그림' },
    status: '정상',
  },
  {
    id: '2026-12-13-naksan',
    title: '낙산공원 성곽길 산책',
    date: '2026-12-13',
    startTime: '08:00',
    endTime: '09:30',
    neighborhood: '종로구',
    place: {
      name: '혜화역 2번 출구',
      address: '서울 종로구 대학로 120',
      lat: 37.5822,
      lon: 127.0019,
    },
    courseDescription:
      '혜화역에서 출발해 낙산공원 성곽길을 따라 오르고, 이화마을을 지나 동대문 방향으로 내려와요. 오르막 계단 구간이 조금 있어요.',
    distanceKm: 3.0,
    durationMinutes: 90,
    difficulty: '보통',
    bring: ['편한 운동화', '따뜻한 겉옷', '물 한 병'],
    host: HOST,
    notes: WEATHER_NOTE,
    image: { src: '/images/naksan.svg', alt: '언덕 위로 이어진 성곽길 그림' },
    status: '정상',
  },
];

/** id로 모임 하나를 찾는다. 없으면 undefined. */
export function findWalkById(id: string): Walk | undefined {
  return walks.find((walk) => walk.id === id);
}
