// WMO 날씨 코드 → 한국어 상태와 아이콘 이름 (기획서 8.5절)

export type WeatherIconName = 'sun' | 'cloud' | 'rain' | 'snow';

export interface WeatherCodeInfo {
  label: string;
  icon: WeatherIconName;
}

const UNKNOWN: WeatherCodeInfo = { label: '알 수 없음', icon: 'cloud' };

function inRange(code: number, min: number, max: number): boolean {
  return code >= min && code <= max;
}

/** WMO 코드에 맞는 한국어 상태와 아이콘을 돌려준다. 모르는 코드는 "알 수 없음". */
export function getWeatherCodeInfo(code: number): WeatherCodeInfo {
  if (code === 0) return { label: '맑음', icon: 'sun' };
  if (code === 1 || code === 2) return { label: '구름 조금', icon: 'cloud' };
  if (code === 3) return { label: '흐림', icon: 'cloud' };
  if (code === 45 || code === 48) return { label: '안개', icon: 'cloud' };
  if (inRange(code, 51, 57)) return { label: '이슬비', icon: 'rain' };
  if (inRange(code, 61, 67) || inRange(code, 80, 82)) return { label: '비', icon: 'rain' };
  if (inRange(code, 71, 77) || code === 85 || code === 86) return { label: '눈', icon: 'snow' };
  if (inRange(code, 95, 99)) return { label: '뇌우', icon: 'rain' };
  return UNKNOWN;
}
