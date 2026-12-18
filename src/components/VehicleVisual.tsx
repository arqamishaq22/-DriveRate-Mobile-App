import { useState } from 'react';
import { Car } from 'lucide-react';
import type { Vehicle } from '../types';

interface VehicleVisualProps {
  vehicle: Vehicle;
  mode?: 'card' | 'detail';
  overrideImage?: string;
  overrideClassName?: string;
  overrideBlendOnLight?: boolean;
  className?: string;
  compact?: boolean;
  priority?: boolean;
  transparentBg?: boolean;
}

export function VehicleVisual({
  vehicle,
  mode = 'card',
  overrideImage,
  overrideClassName,
  overrideBlendOnLight,
  className = '',
  priority = false,
  transparentBg = false,
}: VehicleVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const src =
    overrideImage ?? (mode === 'detail' && vehicle.detailImage ? vehicle.detailImage : vehicle.image);
  const imgClass =
    overrideClassName ??
    (mode === 'detail' && vehicle.detailImageClassName
      ? vehicle.detailImageClassName
      : vehicle.imageClassName ?? 'object-cover object-center');
  const blend =
    overrideBlendOnLight ??
    (mode === 'detail' ? vehicle.detailBlendOnLight : vehicle.blendOnLight);

  if (imgFailed || !src) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-[#DCE8FF] to-white text-[#0044E9] ${className}`}
      >
        <Car className="w-8 h-8 opacity-60" />
        <span className="mt-1 text-[11px] font-semibold text-slate-600">{vehicle.name}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${transparentBg ? '' : vehicle.studioBg} ${className}`}
    >
      <img
        src={src}
        alt={`${vehicle.year} ${vehicle.name} ${vehicle.subtitle}`}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setImgFailed(true)}
        className={`w-full h-full transition-transform duration-300 ease-out ${imgClass} ${
          blend ? 'mix-blend-multiply' : ''
        }`}
      />
    </div>
  );
}
