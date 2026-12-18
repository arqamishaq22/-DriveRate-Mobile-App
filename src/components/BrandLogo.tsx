interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  layout?: 'horizontal' | 'stacked';
  className?: string;
}

export function BrandLogo({
  tone = 'light',
  size = 'md',
  layout = 'horizontal',
  className = '',
}: BrandLogoProps) {
  const isDarkSurface = tone === 'dark';

  const markSizes = {
    sm: 'w-11 h-6',
    md: 'w-14 h-7',
    lg: 'w-32 h-14',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-4xl',
  };

  return (
    <span
      className={`inline-flex ${
        layout === 'stacked' ? 'flex-col items-center gap-1' : 'items-center gap-2'
      } select-none ${className}`}
    >
      <svg
        viewBox="0 0 120 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M8 38C18 32 34 28 58 26.5C77 25.3 94 26.2 108 30.5C110.5 31.3 111.5 33.8 109.5 35.8C108.3 37 106.5 37.8 104 38.2"
          stroke={isDarkSurface ? '#60A5FA' : '#0044E9'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M16 33.5C25 25.5 39 14.5 57.5 13C72 11.8 84 15.8 94.5 23.2"
          stroke={isDarkSurface ? '#FFFFFF' : '#0F172A'}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M36 25.5C45 19.8 57 17.5 70 18.8"
          stroke={isDarkSurface ? '#93C5FD' : '#1D63FF'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M101 5L103.1 10.6L109 11.1L104.5 14.9L105.9 20.7L101 17.5L96.1 20.7L97.5 14.9L93 11.1L98.9 10.6L101 5Z"
          fill={isDarkSurface ? '#3B82F6' : '#0044E9'}
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-tight leading-none whitespace-nowrap ${textSizes[size]}`}
      >
        <span className={isDarkSurface ? 'text-white' : 'text-slate-900'}>Drive</span>
        <span className={isDarkSurface ? 'text-[#4C91FF]' : 'text-[#0044E9]'}>Rate</span>
      </span>
    </span>
  );
}
