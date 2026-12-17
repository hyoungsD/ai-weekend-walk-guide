import { useEffect, useState } from 'react';
import { fetchWalks, type WalkLoadResult, type WalkSource } from '../services/walkService';
import type { Walk } from '../types/walk';

// 모임 데이터 화면 상태. 한 번 불러온 결과를 모듈에 보관해 페이지를 옮겨도 다시 요청하지 않는다.

export type WalksStatus = 'loading' | 'ready';

export interface UseWalksResult {
  /** 불러오는 중에는 빈 배열 */
  walks: Walk[];
  status: WalksStatus;
  /** 불러오는 중에는 null */
  source: WalkSource | null;
}

export interface UseWalkResult {
  /** 준비가 끝났는데 id가 없으면 undefined */
  walk: Walk | undefined;
  status: WalksStatus;
}

let cachedResult: WalkLoadResult | null = null;
let pendingLoad: Promise<WalkLoadResult> | null = null;

/** 첫 호출에서만 요청하고 이후에는 같은 Promise를 돌려준다. fetchWalks는 실패해도 reject하지 않는다. */
function loadWalksOnce(): Promise<WalkLoadResult> {
  if (!pendingLoad) {
    pendingLoad = fetchWalks().then((result) => {
      cachedResult = result;
      return result;
    });
  }
  return pendingLoad;
}

export function useWalks(): UseWalksResult {
  const [result, setResult] = useState<WalkLoadResult | null>(cachedResult);

  useEffect(() => {
    if (result) return;
    let active = true;
    loadWalksOnce().then((loaded) => {
      if (active) setResult(loaded);
    });
    return () => {
      active = false;
    };
  }, [result]);

  if (!result) return { walks: [], status: 'loading', source: null };
  return { walks: result.walks, status: 'ready', source: result.source };
}

/** 상세 페이지용: id로 모임 하나를 찾는다. */
export function useWalk(id: string): UseWalkResult {
  const { walks, status } = useWalks();
  const walk = status === 'ready' ? walks.find((item) => item.id === id) : undefined;
  return { walk, status };
}
