import { useState } from 'react';
import { Star } from 'lucide-react';

const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very good',
  5: 'Excellent',
};

interface StarDisplayProps {
  rating: number;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export function StarDisplay({ rating, size = 'sm', className = '' }: StarDisplayProps) {
  const iconClass = size === 'xs' ? 'w-3.5 h-3.5' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            className={`${iconClass} ${
              filled ? 'fill-[#FFC107] text-[#FFC107]' : 'fill-transparent text-slate-300'
            }`}
          />
        );
      })}
    </span>
  );
}

interface StarInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function StarInput({ value, onChange }: StarInputProps) {
  const [hovered, setHovered] = useState<number>(0);
  const activeValue = hovered || value;

  return (
    <div className="flex flex-col gap-2">
      <div
        className="inline-flex items-center gap-1"
        role="radiogroup"
        aria-label="Vehicle rating"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= activeValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''} — ${RATING_LABELS[star]}`}
              onMouseEnter={() => setHovered(star)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(0)}
              onClick={() => onChange(star)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4CE6] cursor-pointer"
            >
              <Star
                className={`w-9 h-9 transition-colors duration-150 ${
                  filled ? 'fill-[#FFC107] text-[#FFC107]' : 'fill-transparent text-slate-300'
                }`}
              />
            </button>
          );
        })}
      </div>
      <p className="text-sm font-medium text-slate-600 tabular-nums min-h-[20px]">
        {activeValue > 0 ? `${activeValue}.0 · ${RATING_LABELS[activeValue]}` : 'Tap a star to select your rating'}
      </p>
    </div>
  );
}
