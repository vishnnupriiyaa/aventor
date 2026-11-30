import React from 'react';
import { DISCO_BALL_IMG } from '../data/aventorData';

export const DiscoBallIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 34,
  className = '',
}) => (
  <span
    className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 shadow-sm border border-white/60 ${className}`}
    style={{ width: size, height: size, backgroundColor: '#FFC4D2' }}
  >
    <img
      src={DISCO_BALL_IMG}
      alt="Aventor disco ball"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover scale-125"
    />
  </span>
);

export const AventorWordmark: React.FC<{
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}> = ({ onClick, size = 'md' }) => {
  const textSize =
    size === 'lg' ? 'text-3xl sm:text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl sm:text-[28px]';
  const ballSize = size === 'lg' ? 40 : size === 'sm' ? 28 : 34;

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1032] rounded-lg"
    >
      <span
        className={`font-serif-display font-bold tracking-[0.04em] text-white drop-shadow-[0_1px_2px_rgba(122,16,50,0.32)] ${textSize}`}
      >
        AVENTOR
      </span>
      <DiscoBallIcon
        size={ballSize}
        className="transition-transform duration-200 group-hover:rotate-12"
      />
    </button>
  );
};

export const AventorScallopedLogo: React.FC<{ size?: number }> = ({ size = 280 }) => {
  // Generates a smooth 24-lobe scalloped circle path matching the uploaded logo
  const lobes = 24;
  const cx = 150;
  const cy = 150;
  const outerR = 138;
  const innerR = 128;

  const buildScallopPath = (rMax: number, rMin: number) => {
    let d = '';
    for (let i = 0; i < lobes; i++) {
      const a0 = (i / lobes) * Math.PI * 2;
      const aMid = ((i + 0.5) / lobes) * Math.PI * 2;
      const a1 = ((i + 1) / lobes) * Math.PI * 2;
      const x0 = cx + rMin * Math.cos(a0);
      const y0 = cy + rMin * Math.sin(a0);
      const xc = cx + (rMax + 8) * Math.cos(aMid);
      const yc = cy + (rMax + 8) * Math.sin(aMid);
      const x1 = cx + rMin * Math.cos(a1);
      const y1 = cy + rMin * Math.sin(a1);
      if (i === 0) d += `M ${x0.toFixed(2)} ${y0.toFixed(2)} `;
      d += `Q ${xc.toFixed(2)} ${yc.toFixed(2)} ${x1.toFixed(2)} ${y1.toFixed(2)} `;
    }
    return d + 'Z';
  };

  const outerPath = buildScallopPath(outerR, innerR);
  const innerStrokePath = buildScallopPath(outerR - 11, innerR - 11);

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full drop-shadow-[0_12px_28px_rgba(155,58,86,0.22)]"
        aria-label="Aventor official scalloped disco ball logo"
      >
        <path d={outerPath} fill="#FFA3C0" />
        <path d={innerStrokePath} fill="none" stroke="#FFF4F7" strokeWidth="1.8" opacity="0.9" />
        {/* Four-point white sparkles */}
        <path d="M52 142 L55 150 L63 153 L55 156 L52 164 L49 156 L41 153 L49 150 Z" fill="#FFFFFF" />
        <path d="M248 142 L251 150 L259 153 L251 156 L248 164 L245 156 L237 153 L245 150 Z" fill="#FFFFFF" />
        <path d="M150 243 L152.5 249 L158.5 251.5 L152.5 254 L150 260 L147.5 254 L141.5 251.5 L147.5 249 Z" fill="#FFFFFF" />
        <path d="M112 72 L114 77 L119 79 L114 81 L112 86 L110 81 L105 79 L110 77 Z" fill="#FFFFFF" />
      </svg>

      {/* Hanging chain + disco ball + A V E N T O R overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div
          className="w-0.5 bg-slate-400/80 rounded-full -mt-5"
          style={{ height: size * 0.14 }}
        />
        <div
          className="rounded-full overflow-hidden shadow-md border border-white/50 -mt-0.5"
          style={{ width: size * 0.43, height: size * 0.43 }}
        >
          <img
            src={DISCO_BALL_IMG}
            alt="Aventor sparkling disco ball"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-125"
          />
        </div>
        <span
          className="mt-2.5 font-serif-display font-bold text-white tracking-[0.36em] pl-[0.36em] drop-shadow-[0_1px_2px_rgba(122,16,50,0.28)]"
          style={{ fontSize: size * 0.068 }}
        >
          AVENTOR
        </span>
      </div>
    </div>
  );
};
