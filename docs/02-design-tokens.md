# 디자인 토큰 (v0.2)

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
| `--color-primary` / `-strong` / `-soft` | #2f6b4f / #234f3b / #e5efe8 | 버튼, 현재 메뉴, 쉬움 배지 |
| `--color-accent` / `-soft` | #e2843a / #fde7d2 | 해, 날씨 강조 |
| `--color-focus` | #b85a17 | :focus-visible 외곽선 |
| `--color-danger` / `-soft` | #b03e2c / #fbe8e4 | 취소 배지·배너 |
| `--color-normal` / `-bg`, `--color-hard` / `-bg` | #85550f / #fbeed5, #9a3829 / #f8e1db | 난이도 배지 |
| `--color-weather-sun/cloud/rain/snow` | #c4651e / #7b8995 / #3d72b3 / #5288b8 | 날씨 아이콘 (currentColor). 따뜻한 바탕(#fdf4e8) 위에서 모두 3:1 이상 |
| `--color-kakao` / `--color-on-kakao` | #fee500 / #191919 | 카카오맵 버튼 |
| `--color-naver` / `--color-on-naver` | #00843d / #ffffff | 네이버지도 버튼 (흰 글자 대비 위해 브랜드색보다 어둡게) |
| `--color-sky-*`, `--color-hill-*`, `--color-tree*`, `--color-path`, `--color-water` | | 풍경 일러스트 |

## 글꼴
- `--font-family-base`: Pretendard Variable, 시스템 한글 글꼴 대체
- 크기: xs 13, sm 14, md 16, lg 18, xl 22, 2xl 28, 3xl 36(768px 이상 페이지 제목), display clamp(30–46px)
- 굵기: 400 / 500 / 700, 줄 간격: 1.2(제목) / 1.6(본문)

## 간격·둥글기·크기
- 간격 `--space-1~16`: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px
- 둥글기: sm 6, md 12, lg 20, pill 999px
- 그림자 `--shadow-card`: 카드 hover, 홈 하이라이트
- 크기: 터치 44px, 버튼 48px, 배지 26px, 헤더 64px, 본문 최대폭 1120px, 상세 오른쪽 열 360px, 아이콘 16/20/28/64px (xs/sm/md/lg)
