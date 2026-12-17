// 장식용 아이콘. 항상 aria-hidden이며, 의미는 옆의 텍스트가 전달한다.
export type IconName =
  | 'sun' | 'cloud' | 'rain' | 'snow'
  | 'pin' | 'ext' | 'check' | 'people' | 'free'
  | 'alert' | 'calendar' | 'image' | 'arrow' | 'retry';

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  );
}
