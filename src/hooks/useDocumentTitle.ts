import { useEffect } from 'react';

const SITE_NAME = '주말 동네 산책';

/** 페이지마다 브라우저 탭 제목을 "페이지 · 주말 동네 산책"으로 바꾼다. */
export function useDocumentTitle(pageTitle: string): void {
  useEffect(() => {
    document.title = `${pageTitle} · ${SITE_NAME}`;
  }, [pageTitle]);
}
