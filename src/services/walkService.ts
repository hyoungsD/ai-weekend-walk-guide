import { walks as fallbackWalks } from '../data/walks';
import type { Walk } from '../types/walk';
import { validateWalks } from './walkValidation';

// 모임 데이터 불러오기. public/data/walks.json을 읽고, 실패하면 내장 기본 데이터(src/data/walks.ts)를 쓴다.
// 이 함수는 예외를 던지지 않고 항상 WalkLoadResult를 반환한다.

const WALKS_URL = `${import.meta.env.BASE_URL}data/walks.json`;
/** 이 시간 안에 응답이 없으면 요청을 끊고 기본 데이터를 쓴다. */
export const WALKS_TIMEOUT_MS = 5000;

export type WalkSource = 'remote' | 'fallback';

export type WalkFallbackReason =
  | 'timeout'
  | 'network'
  | 'http'
  | 'invalid-json'
  | 'not-array'
  | 'no-valid-items';

export interface WalkLoadResult {
  walks: Walk[];
  source: WalkSource;
  /** source가 'fallback'일 때 그 이유 */
  fallbackReason?: WalkFallbackReason;
}

function fallbackResult(reason: WalkFallbackReason, detail?: unknown): WalkLoadResult {
  console.warn(`[walkService] 기본 모임 데이터를 사용해요 (${reason})`, detail ?? '');
  return { walks: fallbackWalks, source: 'fallback', fallbackReason: reason };
}

async function readJson(response: Response): Promise<{ ok: true; json: unknown } | { ok: false }> {
  try {
    return { ok: true, json: (await response.json()) as unknown };
  } catch {
    return { ok: false };
  }
}

export async function fetchWalks(): Promise<WalkLoadResult> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, WALKS_TIMEOUT_MS);

  try {
    const response = await fetch(WALKS_URL, { signal: controller.signal });
    if (!response.ok) return fallbackResult('http', response.status);

    const parsed = await readJson(response);
    if (!parsed.ok) return fallbackResult(timedOut ? 'timeout' : 'invalid-json');
    if (!Array.isArray(parsed.json)) return fallbackResult('not-array');

    const { walks, rejected } = validateWalks(parsed.json);
    if (rejected.length > 0) console.warn('[walkService] 잘못된 모임 항목을 제외했어요', rejected);
    if (walks.length === 0) return fallbackResult('no-valid-items');
    return { walks, source: 'remote' };
  } catch (error) {
    return fallbackResult(timedOut ? 'timeout' : 'network', error);
  } finally {
    clearTimeout(timer);
  }
}
