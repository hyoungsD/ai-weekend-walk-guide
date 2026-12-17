import type { Walk, WalkDifficulty, WalkStatus } from '../types/walk';

// 외부 JSON(public/data/walks.json)의 모임 항목 검사. 모두 순수 함수.
// 잘못된 항목은 이유와 함께 걸러 내고, 올바른 항목만 Walk로 돌려준다.

const STATUSES: readonly WalkStatus[] = ['정상', '취소'];
const DIFFICULTIES: readonly WalkDifficulty[] = ['쉬움', '보통', '어려움'];
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

type UnknownRecord = Record<string, unknown>;

export type WalkCheck = { ok: true; walk: Walk } | { ok: false; reason: string };

export interface WalkValidationResult {
  walks: Walk[];
  /** 걸러 낸 항목별 이유 (몇 번째 항목인지 포함) */
  rejected: string[];
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/** "YYYY-MM-DD" 형식이면서 실제로 있는 날짜인지 (예: 2026-02-30은 거짓). */
export function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

export function isValidTimeString(value: unknown): value is string {
  return typeof value === 'string' && TIME_PATTERN.test(value);
}

export function isValidLatitude(value: unknown): value is number {
  return isFiniteNumber(value) && value >= -90 && value <= 90;
}

export function isValidLongitude(value: unknown): value is number {
  return isFiniteNumber(value) && value >= -180 && value <= 180;
}

function isWalkStatus(value: unknown): value is WalkStatus {
  return STATUSES.some((status) => status === value);
}

function isWalkDifficulty(value: unknown): value is WalkDifficulty {
  return DIFFICULTIES.some((difficulty) => difficulty === value);
}

/** 문자열 필드 중 비어 있거나 문자열이 아닌 첫 번째 이름. 모두 정상이면 null. */
function findBadString(record: UnknownRecord, keys: readonly string[]): string | null {
  return keys.find((key) => !isNonEmptyString(record[key])) ?? null;
}

function checkPlace(value: unknown): string | null {
  if (!isRecord(value)) return 'place가 객체가 아니에요';
  const bad = findBadString(value, ['name', 'address']);
  if (bad) return `place.${bad}가 비어 있거나 문자열이 아니에요`;
  if (!isValidLatitude(value.lat)) return 'place.lat가 -90~90 사이 숫자가 아니에요';
  if (!isValidLongitude(value.lon)) return 'place.lon이 -180~180 사이 숫자가 아니에요';
  return null;
}

function checkNested(record: UnknownRecord): string | null {
  const placeError = checkPlace(record.place);
  if (placeError) return placeError;
  if (!isRecord(record.host) || findBadString(record.host, ['name', 'contact'])) {
    return 'host.name / host.contact가 올바르지 않아요';
  }
  if (!isRecord(record.image) || findBadString(record.image, ['src', 'alt'])) {
    return 'image.src / image.alt가 올바르지 않아요';
  }
  if (!Array.isArray(record.bring) || !record.bring.every((item) => typeof item === 'string')) {
    return 'bring이 문자열 배열이 아니에요';
  }
  return null;
}

/** 항목 하나를 검사한다. 통과하면 필요한 필드만 골라 새 Walk 객체로 만든다. */
export function checkWalk(value: unknown): WalkCheck {
  if (!isRecord(value)) return { ok: false, reason: '객체가 아니에요' };
  const bad = findBadString(value, ['id', 'title', 'neighborhood', 'courseDescription']);
  if (bad) return { ok: false, reason: `${bad}가 비어 있거나 문자열이 아니에요` };
  if (!isValidDateString(value.date)) {
    return { ok: false, reason: `date가 실제 YYYY-MM-DD 날짜가 아니에요 (${String(value.date)})` };
  }
  if (!isValidTimeString(value.startTime) || !isValidTimeString(value.endTime)) {
    return { ok: false, reason: 'startTime / endTime이 HH:mm 형식이 아니에요' };
  }
  if (!isWalkStatus(value.status)) {
    return { ok: false, reason: `status는 '정상' 또는 '취소'여야 해요 (${String(value.status)})` };
  }
  if (!isWalkDifficulty(value.difficulty)) return { ok: false, reason: 'difficulty 값이 올바르지 않아요' };
  if (!isFiniteNumber(value.distanceKm) || value.distanceKm < 0) {
    return { ok: false, reason: 'distanceKm가 0 이상 숫자가 아니에요' };
  }
  if (!isFiniteNumber(value.durationMinutes) || value.durationMinutes < 0) {
    return { ok: false, reason: 'durationMinutes가 0 이상 숫자가 아니에요' };
  }
  if (value.notes !== undefined && typeof value.notes !== 'string') {
    return { ok: false, reason: 'notes가 문자열이 아니에요' };
  }
  const nestedError = checkNested(value);
  if (nestedError) return { ok: false, reason: nestedError };

  // 위 검사로 모든 필드의 타입이 확인되었다.
  const raw = value as unknown as Walk;
  const walk: Walk = {
    id: raw.id,
    title: raw.title,
    date: raw.date,
    startTime: raw.startTime,
    endTime: raw.endTime,
    neighborhood: raw.neighborhood,
    place: { name: raw.place.name, address: raw.place.address, lat: raw.place.lat, lon: raw.place.lon },
    courseDescription: raw.courseDescription,
    distanceKm: raw.distanceKm,
    durationMinutes: raw.durationMinutes,
    difficulty: raw.difficulty,
    bring: [...raw.bring],
    host: { name: raw.host.name, contact: raw.host.contact },
    image: { src: raw.image.src, alt: raw.image.alt },
    status: raw.status,
  };
  if (raw.notes !== undefined) walk.notes = raw.notes;
  return { ok: true, walk };
}

/** 배열 전체를 검사한다. id가 겹치면 먼저 나온 항목만 남긴다. */
export function validateWalks(items: readonly unknown[]): WalkValidationResult {
  const walks: Walk[] = [];
  const rejected: string[] = [];
  const seenIds = new Set<string>();
  items.forEach((item, index) => {
    const result = checkWalk(item);
    if (!result.ok) {
      rejected.push(`${index}번 항목: ${result.reason}`);
    } else if (seenIds.has(result.walk.id)) {
      rejected.push(`${index}번 항목: id가 겹쳐요 (${result.walk.id})`);
    } else {
      seenIds.add(result.walk.id);
      walks.push(result.walk);
    }
  });
  return { walks, rejected };
}
