import type { WeatherIconName } from '../../services/weatherCodes';
import { Icon } from '../common/Icon';

interface WeatherIconProps {
  name: WeatherIconName;
  /** md: 날씨 카드(64px), sm: 작은 자리(28px) */
  size?: 'sm' | 'md';
}

/** 날씨 아이콘 4종. 장식이라 aria-hidden이고, 한국어 상태 텍스트를 항상 옆에 함께 쓴다. */
export function WeatherIcon({ name, size = 'md' }: WeatherIconProps) {
  const sizeClass = size === 'sm' ? ' weather-icon--sm' : '';
  return <Icon name={name} className={`weather-icon${sizeClass} weather-icon--${name}`} />;
}
