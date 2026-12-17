# 디자인 토큰 (v0.3)

분위기: 차분하고 따뜻한 주말 아침 동네 산책. 아침 햇살 바탕 + 공원 초록 + 해의 주황 한 가지 강조.
원본 값은 `design/tokens.css`에 있고, 구현 시 `src/styles/tokens.css`로 그대로 옮긴다.

## 색상
| 토큰 | 값 | 용도 |
|---|---|---|
| `--color-bg` / `--color-surface` | #ffffff | 페이지·카드 바탕 |
| `--color-surface-warm` | #fdf4e8 | 페이지 머리, 날씨 카드 바탕 |
| `--color-surface-muted` | #f6f4f0 | 푸터, 안내 상자 |
| `--color-border` / `--color-border-strong` | #ebe5da / #d6ccbd | 선 |
| `--color-text` / `-muted` / `-subtle` | #1f2421 / #545a56 / #6b706c | 글자 |
| `--color-primary` / `-strong` / `-soft` | #2f6b4f / #234f3b / #e5efe8 | 버튼, 현재 메뉴 |
| `--color-on-primary` | #ffffff | 초록 버튼 글자 |
| `--color-accent` / `-soft` / `--color-on-accent` | #e2843a / #fde7d2 / #1f2421 | D-day 칩 바탕·글자, 날씨 카드 테두리 |
| `--color-focus` | #b85a17 | :focus-visible 외곽선 |
| `--color-danger` / `-soft` / `--color-on-danger` | #b03e2c / #fbe8e4 / #ffffff | 취소 배지·배너 |
| `--color-easy` / `-bg`, `--color-normal` / `-bg`, `--color-hard` / `-bg` | #2f6b4f / #e5efe8, #85550f / #fbeed5, #9a3829 / #f8e1db | 난이도 배지 (쉬움은 primary와 같은 값) |
| `--color-weather-sun/cloud/rain/snow` | #c4651e / #7b8995 / #3d72b3 / #5288b8 | 날씨 아이콘 (currentColor). 따뜻한 바탕(#fdf4e8) 위에서 모두 3:1 이상 |
| `--color-kakao` / `--color-on-kakao` | #fee500 / #191919 | 카카오맵 버튼 |
| `--color-naver` / `--color-on-naver` | #00843d / #ffffff | 네이버지도 버튼 (흰 글자 대비 위해 브랜드색보다 어둡게) |
| `--color-sky-top/-bottom`, `--color-sun`, `--color-hill-far/-mid/-near`, `--color-tree`, `--color-tree-light`, `--color-trunk`, `--color-path`, `--color-water` | | 풍경 일러스트 (해 그림은 `--color-sun`, 강조색과 별개) |

## 글꼴
- `--font-family-base`: Pretendard Variable, 시스템 한글 글꼴 대체
- 크기: xs 13, sm 14, md 16, lg 18, xl 22, 2xl 28, 3xl 36(768px 이상 페이지 제목), display clamp(30–46px)
- 굵기: 400 / 500 / 700, 줄 간격: 1.2(제목) / 1.6(본문)
- 자간: `--letter-spacing-tight` -0.01em(카드·섹션 제목), `--letter-spacing-tighter` -0.02em(페이지 제목, 히어로)

## 간격·둥글기·크기
- 간격 `--space-1~16`: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px
- 둥글기: sm 6, md 12, lg 20, pill 999px
- 그림자 `--shadow-card`: 카드 hover, 홈 하이라이트
- 크기: 터치 44px, 버튼 48px, 배지 26px, 헤더 64px, 본문 최대폭 1120px, 상세 오른쪽 열 360px, 아이콘 16/20/28/64px (xs/sm/md/lg)
- 홈 전용 크기: `--hero-min-height` 500px, `--hero-scene-height` 190px, `--hero-text-max` 600px, `--measure-lead` 30em, `--highlight-thumb-min` 300px
- 밑줄 간격 `--underline-offset` 2px

## 테두리·포커스
- 테두리 굵기: `--border-width-thin` 1px(구분선·카드 테두리), `--border-width-thick` 3px(선택된 탭 밑줄)
- 포커스 외곽선: `--focus-ring-width` 3px(:focus-visible 외곽선), `--focus-ring-offset` 2px(외곽선과 요소 사이)

## 움직임
- `--duration-fast` 0.15s (카드 hover), `--duration-shimmer` 1.4s (날씨 로딩 막대). `prefers-reduced-motion`이면 로딩 막대를 멈춰요.

## 화면 너비 기준
미디어 쿼리에는 CSS 변수를 쓸 수 없어 숫자로 적고, 아래 값과 맞춰요.
| 기준 | 바뀌는 것 |
|---|---|
| 기본 (375px~) | 1열, 모바일 여백 |
| 768px | 목록 2열, 홈 하이라이트 좌우 배치, 큰 제목 |
| 1024px | 상세 오른쪽 날씨·집결지 고정 열 |
| 1280px | 목록 3열 |
