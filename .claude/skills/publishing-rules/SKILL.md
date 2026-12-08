---
name: publishing-rules
description: UI 컴포넌트나 페이지 레이아웃을 퍼블리싱할 때 사용하는 디자인 토큰 및 웹 표준 규칙
---

# 퍼블리싱 & 유지보수 체크리스트

1. **토큰 사용:** 모든 색상, 폰트 크기, 여백은 `var(--color-*)`, `var(--space-*)`, `var(--font-*)` 형태로 `tokens.css`에서 참조한다.
2. **클래스/컴포넌트 명명:** 컴포넌트 파일명은 `PascalCase.tsx`, 스타일 파일은 `ComponentName.module.css`(또는 프로젝트 규칙)로 1:1 매칭한다.
3. **상태별 UI 포함:** 카드 리스트나 상세 영역에는 반드시 `isLoading`, `isEmpty`, `error` 상태 표현을 포함한다.
4. **인라인 스타일 금지:** 동적 수치 계산이 꼭 필요한 경우가 아니면 `style={{ ... }}` 인라인 스타일을 사용하지 않는다.
