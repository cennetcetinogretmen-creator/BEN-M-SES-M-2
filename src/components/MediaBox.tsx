import { useState } from 'react';
import { CardVisualMode } from '../types';
import { AacArtwork } from './AacArtwork';

interface MediaBoxProps {
  src?: string;
  alt: string;
  mode?: CardVisualMode;
  icon?: string;
  iconSizeClass?: string;
  className?: string;
}

export function MediaBox({
  src,
  alt,
  mode = 'photo',
  icon = 'chat_bubble',
  className = '',
}: MediaBoxProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const isSvgRef = Boolean(src && src.startsWith('svg:'));
  const svgKey = mode === 'pictogram' ? icon : isSvgRef && src ? src.slice(4) : icon;
  const showPhoto = mode === 'photo' && Boolean(src) && !isSvgRef && !imgFailed;

  return (
    <div
      className={`w-full aspect-[4/3] rounded bg-light-surface-container overflow-hidden border border-light-outline-variant flex items-center justify-center ${className}`}
    >
      {showPhoto ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <AacArtwork artworkId={svgKey} className="w-full h-full" />
      )}
    </div>
  );
}
