# 주말 동네 산책 모임 안내 웹서비스 기획서 (PRD)

## 0. 문서 정보

| 항목 | 내용 |
|---|---|
| 문서명 | 주말 동네 산책 모임 안내 웹서비스 PRD |
| 버전 | v0.3 (1차 실습 범위 확정판, 검토 반영) |
| 작성일 | 2026-12-08 |
| 작성 역할 | 기획(planner) |
| 관련 문서 | `CLAUDE.md`(프로젝트 규칙), `docs/02-design-tokens.md`(디자인 토큰) |
| 문서 상태 | **확정** (1차 구현 착수 가능, 배포 환경은 구현 후 결정, 없는 경로 처리는 오픈 이슈) |

**v0.3 검토 반영 내역**
- 완료 기준에 CLAUDE.md 필수 항목(타입 체크, 린트, 시맨틱 HTML, 접근성, fetch 직접 호출 금지) 추가
- `WalkStatus`를 `'정상' | '취소'`로 변경
- 취소 모임의 탭 분류와 홈 하이라이트 제외 규칙 명확화
- 날씨 요청 5초 타임아웃 추가
- 날씨 카드에 단순 SVG 아이콘 4종 포함
- 정의되지 않은 경로(`*`) 처리 방식은 오픈 이슈로 기록

---

## 1. 배경 및 목적

### 1.1 배경
- 동네 주민이 주말 산책 모임 정보를 찾으려면 단톡방 공지나 전단지 등 흩어진 안내를 확인해야 한다.
- 야외 활동 특성상 산책 날짜의 **날씨 예보** 확인이 중요하지만, 일정·장소와 함께 볼 수 있는 단순한 안내 페이지가 없다.
- 운영자는 회원 가입이나 결제 관리 없이 **데이터 파일 하나만 고쳐 일정을 관리**할 수 있는 가벼운 구조를 원한다.

### 1.2 목적
1. 다가오는 주말 산책 모임의 **일정, 집결지, 코스, 준비물**을 한눈에 안내한다.
2. 상세 페이지에서 산책 날짜의 **날씨 예보**를 함께 제공한다.
3. AI 에이전트 협업(기획 → 퍼블리싱 → 개발 → QA)을 통해 **사람이 직접 유지보수할 수 있는 표준 코드 구조**를 만든다.

### 1.3 성공 지표 (정성)
- 방문자가 홈에서 **3번 이내의 클릭**으로 원하는 모임의 집결지와 날씨를 확인할 수 있다.
- 운영자가 `src/data/walks.ts` 배열에 항목을 추가·수정해 새 모임이나 취소 상태를 반영할 수 있다.

---

## 2. 범위 (v0.3 vs. v1.0 구분)

### 2.1 v0.3 포함 범위 (In Scope — 이번 실습 목표)
| 구분 | 내용 |
|---|---|
| 페이지 | 홈(`/`), 목록(`/walks`), 상세(`/walks/:id`) 총 3페이지 |
| 데이터 | 정적 데이터 파일(`src/data/walks.ts`) 기반 조회 |
| 목록 기능 | `예정` / `지난 모임` 탭 전환 및 날짜순 정렬 |
| 날씨 API | **상세 페이지(`/walks/:id`)**에서 Open-Meteo Forecast API로 산책 날짜 날씨 표시 |
| 날씨 아이콘 | 단순 SVG 아이콘 4종(`sun`, `cloud`, `rain`, `snow`) + 한국어 상태 텍스트 |
| 지도 | 카카오맵 / 네이버지도 **외부 링크**만 제공 (지도 SDK 미사용) |
| 반응형 | 375px(모바일), 768px(태블릿), 1280px(데스크톱) 레이아웃 |
| 접근성 | 시맨틱 HTML, 의미 있는 이미지 `alt`, `:focus-visible` 키보드 포커스 표시 |

### 2.2 영구 제외 범위 (Out of Scope)
- 회원가입, 로그인, 인증/권한, 주문/결제
- 참가 신청 폼 및 개인정보 수집 (문의는 운영자 연락처 안내 텍스트로 대체)
- 관리자 화면(CMS), 별도 데이터베이스(DB), 지도 SDK 삽입
- 4번째 페이지 (없는 ID는 상세 페이지 안에서 안내. 정의되지 않은 경로의 처리 방식은 오픈 이슈 O-2)

### 2.3 v1.0 고도화 백로그 (이번 구현에서 제외, 1차 완료 후 순차 추가)
- 목록 카드 날씨 배지 및 요청 중복 캐시 최적화
- 동네/난이도 다중 필터, 지난 모임 3개월 노출 제한
- 산책 적합도 힌트 문구 규칙 (`walkHint.ts`)
- 날씨 SVG 아이콘 12종으로 확장 (v0.3은 4종)
- `validateWalks()` 런타임 검증기, Vitest 경계값 단위 테스트, Lighthouse 90점 튜닝

---

## 3. 주요 사용자 (페르소나)

| 페르소나 | 특징 | 주요 목표 | 핵심 동선 |
|---|---|---|---|
| **P1. 처음 참여하는 동네 주민** (30대) | 모바일(375px) 접속. 분위기와 난이도가 궁금함 | 이번 주말 모임 유무, 집결지 위치, 코스 난이도 확인 | 홈 → 상세 |
| **P2. 정기 참여자** (60대) | 일정은 알고 있고 비 소식과 준비물이 궁금함 | 산책 날짜 날씨 예보, 준비물 확인 | 목록 → 상세 |
| **P3. 모임 운영자** (40대) | 기초적인 텍스트/파일 편집 가능 | 새 모임 추가, 취소 상태 변경 | `src/data/walks.ts` 수정 |

---

## 4. 사이트맵 및 페이지 요약

```text
/ (홈)
├── /walks (모임 목록)
│   └── /walks/:id (모임 상세)
└── 공통: Header(로고, nav: 홈 / 모임 목록), Footer(운영 안내, 날씨 출처 표기)
```

| # | 페이지 | 경로 | 핵심 역할 | 날씨 표시 여부 |
|---|---|---|---|---|
| 1 | 홈 | `/` | 서비스 소개 + 가장 가까운 예정 모임 하이라이트 | 표시 안 함 (상세 유도) |
| 2 | 목록 | `/walks` | `예정` / `지난 모임` 탭별 모임 카드 목록 및 날짜 정렬 | 표시 안 함 |
| 3 | 상세 | `/walks/:id` | 모임 전체 정보 + 날씨 예보 카드 + 외부 지도 링크 | **표시 (핵심 연동)** |

---

## 5. 핵심 기능 명세 (v0.3)

| ID | 기능 | 상세 설명 | 우선순위 |
|---|---|---|---|
| F-01 | 다가오는 모임 하이라이트 | 오늘(Asia/Seoul) 이후 가장 가까운 **취소되지 않은** 모임 1건(같은 날짜에 2건이면 2건)을 홈에 표시 | 필수 |
| F-02 | 모임 목록 조회 | 모임을 카드 형태로 표시 (375px 1열, 768px 2열, 1280px 3열) | 필수 |
| F-03 | 예정 / 지난 모임 탭 | `예정`(기본)과 `지난 모임` 탭 전환 및 각 탭별 모임 개수 표시 (6장 규칙) | 필수 |
| F-04 | 날짜순 정렬 | `예정` 탭: 가까운 날짜순(오름차순), `지난 모임` 탭: 최근 날짜순(내림차순) | 필수 |
| F-05 | 모임 상세 정보 | 일정, 집결지, 주소, 코스, 거리, 소요 시간, 난이도, 준비물, 연락처, 유의사항 표시 | 필수 |
| F-06 | 상세 페이지 날씨 예보 | Open-Meteo API로 산책 날짜의 날씨 아이콘과 상태, 최고/최저 기온, 강수확률 표시 | 필수 |
| F-07 | 외부 지도 링크 | 카카오맵 / 네이버지도에서 집결지를 새 탭으로 열기 | 필수 |
| F-08 | 없는 모임 처리 | 존재하지 않는 `id` 접근 시 상세 페이지 내에서 안내 문구와 목록 이동 버튼 표시 | 필수 |

---

## 6. 모임 상태 및 날짜 판별 규칙 (단일 기준)

운영자 실수를 막기 위해 **취소 여부만 데이터에서 관리하고, 예정/지난 모임 구분은 날짜로 자동 계산**한다.

1. **기준 시각:** 모든 "오늘" 계산은 `Asia/Seoul` 기준 `YYYY-MM-DD` 문자열 비교를 사용한다 (`src/utils/date.ts`).
2. **탭 분류 (날짜만 기준, 취소 여부와 무관):**
   - **`예정` 탭:** `walk.date >= 오늘`인 모든 모임.
   - **`지난 모임` 탭:** `walk.date < 오늘`인 모든 모임.
   - 탭 개수 `(N)`은 해당 탭에 보이는 카드 수이며, 취소된 모임도 포함한다.
   - `walk.status === '취소'`인 카드는 어느 탭에 있든 `"취소"` 배지를 함께 표시한다.
3. **취소 모임 제외 대상:**
   - 홈 하이라이트(F-01)에는 취소된 모임을 넣지 않는다.
   - 상세 페이지에서 취소된 모임은 날씨 API를 호출하지 않는다.
4. **예보 가능 날짜 기준 (통일 표현):**
   - Open-Meteo 예보 범위는 **오늘부터 15일 뒤까지(양 끝 날짜 포함)**로 통일한다.
   - `walk.date < 오늘`: 지난 날짜 (API 호출 안 함)
   - `오늘 <= walk.date <= 오늘 + 15일`: 예보 호출 대상
   - `walk.date > 오늘 + 15일`: 예보 범위 밖 (API 호출 안 함, `"예보 준비 중"` 안내)

---

## 7. 페이지별 콘텐츠 구성

### 7.1 홈 (`/`)
- **`header`:** 서비스 타이틀("주말 동네 산책"), 내비게이션(`홈`, `모임 목록`).
- **`section` 소개:** 한 줄 소개, 대표 이미지(`alt` 필수), 참여 방식 3줄 요약(누구나 참여 / 신청 없이 집결지로 / 참가비 무료).
- **`section` 이번 주말 모임:** 가장 가까운 취소되지 않은 모임 카드(제목, 날짜·요일, 시간, 집결지, 난이도) + `"자세히 보기"` 링크. 해당 모임이 없으면 `"현재 예정된 모임이 없어요. 지난 모임을 둘러보세요."` 안내.
- **`section` 바로가기:** `"전체 모임 보기"` 링크(→ `/walks`).
- **`footer`:** 운영 안내 문구, `"날씨 데이터: Open-Meteo.com"` 출처 표기.

### 7.2 목록 (`/walks`)
- **`section` 탭 바:** `예정 (N)` / `지난 모임 (N)` 버튼 탭 (`aria-pressed` 또는 `role="tablist"`).
- **`section` 카드 목록:** `article` 카드 반복(이미지, 제목, 날짜 `YYYY.MM.DD (요일)`, 시간, 집결지 이름, 거리·소요 시간, 난이도 배지, 취소 시 `"취소"` 배지). 카드 클릭 시 `/walks/:id` 이동.
- **빈 상태:** 해당 탭에 모임이 0건일 때 안내 문구 표시.

### 7.3 상세 (`/walks/:id`)
- **`nav` 이동 경로:** `모임 목록 > 모임 제목` (목록으로 돌아가기 링크).
- **`article` 기본 정보:** 대표 이미지, 제목, 상태/난이도 배지, 날짜·요일, 시작~종료 시간, 거리(`km`), 예상 소요 시간. 취소된 모임(`status === '취소'`)은 상단에 `"이 모임은 취소되었습니다."` 강조 배너 표시.
- **`section` 날씨 카드:**
  - 대상: 취소되지 않은 모임 중 **오늘부터 15일 뒤까지(양 끝 포함)** 날짜만 호출.
  - 표시 항목: 날씨 아이콘(SVG, 8.5절) + 날씨 상태(한국어), 최고/최저 기온(`°C`), 강수확률(`%`), 기준 안내(`"Open-Meteo 예보 기준이며 실제 날씨와 다를 수 있습니다."`).
- **`section` 집결지 및 지도:** 장소 이름, 도로명 주소, `"카카오맵에서 보기"`, `"네이버지도에서 보기"` 외부 링크(`target="_blank" rel="noopener noreferrer"`).
- **`section` 코스 및 준비물:** 코스 설명 텍스트, 준비물 목록(`ul`).
- **`section` 문의 및 유의사항:** 운영자 이름(닉네임), 연락 안내 텍스트, 유의사항.
- **없는 `id` 처리:** `"요청하신 모임을 찾을 수 없어요."` 문구와 `"모임 목록으로 돌아가기"` 링크 표시.

---

## 8. 데이터 모델 및 외부 연동 명세

### 8.1 데이터 모델 (`src/types/walk.ts`, `src/data/walks.ts`)

```ts
// 예정/지난 구분은 날짜로 자동 계산하므로 status는 취소 여부만 나타낸다.
export type WalkStatus = '정상' | '취소';
export type WalkDifficulty = '쉬움' | '보통' | '어려움';

export interface WalkPlace {
  name: string;        // 집결지 이름 (예: "청계천 오간수교 앞")
  address: string;     // 도로명 주소
  lat: number;         // 위도 (WGS84)
  lon: number;         // 경도 (WGS84)
}

export interface WalkHost {
  name: string;        // 운영자 이름 또는 닉네임
  contact: string;     // 공개 연락 안내 (예: "오픈채팅 '주말동네산책' 검색")
}

export interface WalkImage {
  src: string;         // public/images/ 경로
  alt: string;         // 의미 있는 대체 텍스트
}

export interface Walk {
  id: string;              // URL 고유 슬러그 (예: "2026-12-12-cheonggyecheon")
  title: string;
  date: string;            // "YYYY-MM-DD"
  startTime: string;       // "HH:mm"
  endTime: string;         // "HH:mm"
  neighborhood: string;    // 동네 이름
  place: WalkPlace;
  courseDescription: string;
  distanceKm: number;
  durationMinutes: number;
  difficulty: WalkDifficulty;
  bring: string[];
  host: WalkHost;
  notes?: string;
  image: WalkImage;
  status: WalkStatus;      // 기본 '정상', 취소 시 '취소'
}
```

### 8.2 샘플 데이터 구성 (5건)
1. **이번 주말 정상 (쉬움):** 홈 하이라이트 및 상세 날씨 정상 표시 확인용
2. **다음 주 정상 (보통):** 예정 목록 정렬 및 상세 날씨 확인용
3. **20일 뒤 정상 (쉬움):** 예보 범위 밖(`"예보 준비 중"`) 안내 확인용
4. **예정 날짜지만 취소 (`status: '취소'`):** 예정 탭 취소 배지, 상세 취소 배너, 날씨 미호출, 홈 하이라이트 제외 확인용
5. **지난 날짜 (`status: '정상'`):** 날짜 기준으로 `지난 모임` 탭에 자동 분류되는지, 날씨 미호출 확인용

### 8.3 외부 지도 링크 (`src/utils/mapLinks.ts`)
- **카카오맵:** `https://map.kakao.com/link/map/${encodeURIComponent(place.name)},${place.lat},${place.lon}`
- **네이버지도:** `https://map.naver.com/p/search/${encodeURIComponent(place.address)}`

### 8.4 날씨 API 연동 (`src/services/weatherService.ts`)
- **엔드포인트:** `GET https://api.open-meteo.com/v1/forecast` (API 키 불필요)
- **쿼리 파라미터:** `latitude`, `longitude`, `daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max`, `timezone=Asia/Seoul`, `start_date=${walk.date}`, `end_date=${walk.date}`
- **타임아웃:** `AbortController`로 **5초** 안에 응답이 없으면 요청을 중단하고 `kind: 'error'`를 반환한다. 로딩 문구가 끝나지 않는 상황을 막기 위함이다.
- **예외 처리:** 함수는 예외를 던지지 않고 항상 `WeatherResult`를 반환한다.
- **반환 타입:**

```ts
export type WeatherIconName = 'sun' | 'cloud' | 'rain' | 'snow';

export interface DailyWeather {
  date: string;
  weatherCode: number;
  label: string;                 // 한국어 상태
  icon: WeatherIconName;         // 8.5절 매핑
  tempMax: number;
  tempMin: number;
  precipitationProbability: number | null;
}

export type WeatherResult =
  | { kind: 'ok'; data: DailyWeather }
  | { kind: 'out-of-range'; reason: 'past' | 'too-far' }
  | { kind: 'error'; reason: 'timeout' | 'network' | 'http' | 'invalid-response'; message: string };
```

### 8.5 WMO 날씨 코드 매핑 (`src/services/weatherCodes.ts`)

| WMO 코드 | 한국어 상태 | 아이콘 |
|---|---|---|
| `0` | 맑음 | `sun` |
| `1, 2` | 구름 조금 | `cloud` |
| `3` | 흐림 | `cloud` |
| `45, 48` | 안개 | `cloud` |
| `51~57` | 이슬비 | `rain` |
| `61~67, 80~82` | 비 | `rain` |
| `71~77, 85, 86` | 눈 | `snow` |
| `95~99` | 뇌우 | `rain` |
| 그 외 | 알 수 없음 | `cloud` |

**아이콘 요구사항 (`src/components/walk/WeatherIcon.tsx`)**
- 단순 SVG 4종(`sun`, `cloud`, `rain`, `snow`)을 인라인 SVG로 만든다. 별도 아이콘 라이브러리는 쓰지 않는다.
- `fill`/`stroke`는 `currentColor`를 사용해 `tokens.css`의 색상 변수로 색을 정하고, 크기도 토큰 변수로 지정한다.
- 아이콘은 장식이므로 `aria-hidden="true"`로 숨기고, 한국어 상태 텍스트를 항상 옆에 함께 표시한다.
- props: `name: WeatherIconName`, `size?: 'sm' | 'md'`.

---

## 9. 오류 및 예외 처리 원칙

**핵심 원칙: 날씨 API가 실패해도 모임의 일정·집결지·지도 링크는 절대 가려지지 않는다.**

| 상황 | 처리 방식 |
|---|---|
| 날씨 로딩 중 | 날씨 카드 영역에 `"날씨 정보를 불러오는 중입니다..."` 표시 (`aria-live="polite"`) |
| 날씨 API 오류 / 네트워크 실패 / 5초 타임아웃 | 날씨 카드 영역에만 `"날씨 정보를 불러오지 못했습니다."` + `[다시 시도]` 버튼 표시 |
| 예보 범위 밖 (`오늘 + 15일` 초과) | API 호출 없이 `"예보 준비 중입니다. 산책일 15일 전부터 확인할 수 있어요."` 표시 |
| 지난 모임 또는 취소된 모임 | API 호출 없이 날씨 영역 숨김(또는 안내 문구 표시) |
| 이미지 로드 실패 (`onError`) | 깨진 이미지 아이콘 대신 토큰 배경색 기반 기본 대체 박스 표시 |
| 잘못된 모임 ID (`/walks/wrong-id`) | 상세 페이지 내에서 `"요청하신 모임을 찾을 수 없어요."` + 목록 이동 링크 표시 |
| 정의되지 않은 경로 (`*`) | **오픈 이슈 O-2.** 구현 시점에 확인 후 결정 |

---

## 10. 기술 스택 및 폴더 구조

- **기술 스택:** React + Vite + TypeScript + React Router + CSS Variables (`src/styles/tokens.css`)
- **폴더 구조:**

```text
src/
├── main.tsx
├── App.tsx                  # 라우터(/, /walks, /walks/:id, * 처리는 O-2) 및 공통 레이아웃
├── styles/
│   ├── tokens.css           # 색상, 폰트, 간격, 반경 토큰만 정의
│   └── global.css           # 리셋, 기본 타이포그래피, :focus-visible
├── components/
│   ├── common/              # Header, Footer, Badge, EmptyState, SafeImage
│   └── walk/                # WalkCard, WeatherCard, WeatherIcon, MapLinks
├── pages/
│   ├── HomePage.tsx
│   ├── WalkListPage.tsx
│   └── WalkDetailPage.tsx
├── services/
│   ├── weatherService.ts    # Open-Meteo API 호출, 5초 타임아웃, 에러 정규화
│   └── weatherCodes.ts      # WMO 코드 → 한국어 상태, 아이콘 이름 변환
├── hooks/
│   └── useWeather.ts        # 상세 페이지 날씨 상태 관리
├── data/
│   └── walks.ts             # 샘플 및 운영자 편집용 데이터
├── types/
│   └── walk.ts
└── utils/
    ├── date.ts              # Asia/Seoul 기준 날짜 비교, 요일 포맷, 15일 범위 계산
    └── mapLinks.ts          # 카카오맵 / 네이버지도 URL 생성
```

---

## 11. v0.3 완료 기준 (Definition of Done)

### 11.1 기능
- [ ] 홈(`/`), 목록(`/walks`), 상세(`/walks/:id`) 3개 페이지가 정상 동작한다.
- [ ] 회원가입, 로그인, 결제, 개인정보 입력 폼이 없다.
- [ ] 홈 하이라이트에 취소된 모임이 나오지 않는다.
- [ ] 목록에서 `예정` / `지난 모임` 탭 전환과 날짜순 정렬이 동작하고, 탭 개수가 6장 규칙(취소 포함)과 일치한다.
- [ ] 상세 페이지에서 **오늘부터 15일 뒤까지(양 끝 포함)** 모임은 날씨 아이콘과 예보가 표시되고, 그 이후 날짜는 `"예보 준비 중"`이 표시된다.
- [ ] 날씨 API 실패나 5초 타임아웃 시에도 일정·집결지·지도 링크는 정상 표시되며 `[다시 시도]`가 동작한다.
- [ ] 카카오맵 / 네이버지도 외부 링크가 새 탭으로 열린다.

### 11.2 퍼블리싱 및 접근성
- [ ] 모바일(375px), 태블릿(768px), 데스크톱(1280px)에서 가로 스크롤 없이 레이아웃이 유지된다.
- [ ] 색상·여백 하드코딩 없이 `src/styles/tokens.css` 변수를 사용한다.
- [ ] 시맨틱 태그(`header`, `main`, `nav`, `section`, `article`, `footer`)를 사용한다.
- [ ] 의미 있는 이미지에는 `alt`가 있고, 날씨 아이콘 같은 장식 요소는 `aria-hidden="true"`로 숨겨진다.
- [ ] Tab 키로 모든 링크와 버튼에 도달할 수 있고 `:focus-visible` 포커스 표시가 보인다.

### 11.3 코드 품질 및 빌드 (CLAUDE.md 기준)
- [ ] 페이지와 컴포넌트에서 `fetch`를 직접 호출하지 않고 `src/services/` 함수를 사용한다.
- [ ] 모든 함수와 컴포넌트 props에 TypeScript 타입이 있다.
- [ ] 한 파일이 가급적 200줄을 넘지 않는다.
- [ ] 타입 체크(`tsc --noEmit`)가 오류 없이 통과한다.
- [ ] 린트(`npm run lint`)가 오류 없이 통과한다.
- [ ] 프로덕션 빌드(`npm run build`)가 오류 없이 통과한다.

---

## 12. 오픈 이슈

| # | 이슈 | 현재 상태 | 결정 시점 |
|---|---|---|---|
| O-1 | 배포 위치 (Vercel 또는 GitHub Pages) | 미정 | 구현 완료 후 |
| O-2 | 정의되지 않은 경로(`*`) 처리 방식 (홈으로 이동 vs 홈 안에서 안내 문구 표시 등) | 미정. 4번째 페이지는 만들지 않음 | 구현 시점에 확인 후 결정 |
