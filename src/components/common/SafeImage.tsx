import { useState } from 'react';
import { Icon } from './Icon';

interface SafeImageProps {
  src: string;
  alt: string;
  /** 취소된 모임처럼 흐리게 보여줄 때 */
  muted?: boolean;
}

/** .thumb 이미지. 불러오지 못하면 깨진 아이콘 대신 토큰 배경색의 대체 박스를 보여준다. */
export function SafeImage({ src, alt, muted = false }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div className="thumb thumb--fallback" role="img" aria-label={`${alt} (이미지를 불러오지 못했어요)`}>
        <Icon name="image" />
        <span aria-hidden="true">이미지를 불러오지 못했어요</span>
      </div>
    );
  }

  return (
    <div className={muted ? 'thumb thumb--muted' : 'thumb'}>
      <img src={src} alt={alt} onError={() => setFailedSrc(src)} />
    </div>
  );
}
