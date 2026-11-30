import React from 'react';
import { InvitationData } from '../types';
import { DISCO_BALL_IMG, GRAD_PORTRAIT_IMG } from '../data/aventorData';

interface InvitationCardProps {
  invitation: InvitationData;
  compact?: boolean;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ invitation, compact = false }) => {
  const {
    title,
    subtitle,
    hostLine,
    dateLabel,
    venueLine,
    rsvpLine,
    themeTone,
  } = invitation;

  if (themeTone === 'grad-sunset') {
    return (
      <div
        className={`relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#1D1712] text-white select-none ${
          compact ? 'p-3' : 'p-5'
        }`}
      >
        <img
          src={GRAD_PORTRAIT_IMG}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />
        <div className="relative z-10 h-full flex flex-col justify-between items-center text-center">
          <div className="mt-4 sm:mt-6">
            <h3
              className={`font-serif-display italic font-bold leading-tight text-white drop-shadow ${
                compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {title}
            </h3>
          </div>
          <div className="w-full space-y-1.5 pb-1">
            <p className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-white/85">
              {subtitle}
            </p>
            <p className="font-serif-display italic text-lg sm:text-xl text-amber-100">
              {hostLine}
            </p>
            <p className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white">
              {dateLabel}
            </p>
            <p className="text-[9px] sm:text-[10px] text-white/80">{venueLine}</p>
            <p className="text-[9px] sm:text-[10px] text-amber-200/90 font-medium">{rsvpLine}</p>
          </div>
        </div>
      </div>
    );
  }

  if (themeTone === 'sage-lace') {
    return (
      <div
        className={`relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#424E32] text-[#353D29] select-none ${
          compact ? 'p-3.5' : 'p-5'
        }`}
      >
        {/* Botanical leaf texture overlay */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #6E7E55 0%, transparent 45%), radial-gradient(circle at 80% 75%, #2B3320 0%, transparent 50%)',
          }}
        />
        {/* Vintage scalloped cream lace frame */}
        <div className="relative z-10 w-full h-full bg-[#FAF6EC] rounded-lg border-4 border-dashed border-[#E6DCC3] p-3 sm:p-4 flex flex-col items-center justify-between text-center shadow-inner">
          <div className="w-full h-full border border-[#D4C7A6] rounded p-2 sm:p-3 flex flex-col items-center justify-between">
            <p className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#5C664A] mt-1">
              {subtitle}
            </p>

            <div className="my-auto space-y-2">
              <h3
                className={`font-serif-display font-bold tracking-wide text-[#2F3624] ${
                  compact ? 'text-xl' : 'text-2xl sm:text-[28px]'
                }`}
              >
                {title}
              </h3>
              <p className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#5C664A]">
                {dateLabel}
              </p>
              {/* Hand-drawn wedding bells SVG */}
              <svg
                viewBox="0 0 64 42"
                className="w-10 h-7 mx-auto text-[#5C664A]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M22 10c-5 2-7 8-8 14l-3 4h18l-2-5c-1-5-1-10-5-13z" />
                <path d="M40 12c4 1 7 6 9 12l4 3-17 3 1-5c1-5 0-9 3-13z" />
                <path d="M27 8c3-3 7-3 10 0" strokeLinecap="round" />
              </svg>
            </div>

            <div className="space-y-0.5 text-[9px] sm:text-[10px] text-[#5C664A]">
              <p>{venueLine}</p>
              <p className="font-semibold text-[#2F3624]">{rsvpLine}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (themeTone === 'disco-glam') {
    return (
      <div
        className={`relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-b from-[#3A081A] via-[#681230] to-[#260410] text-white select-none ${
          compact ? 'p-3.5' : 'p-5'
        }`}
      >
        <div className="relative z-10 w-full h-full border border-pink-200/35 rounded-lg p-3 sm:p-4 flex flex-col items-center justify-between text-center">
          <p className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-pink-200">
            {subtitle}
          </p>
          <div className="my-auto space-y-2.5">
            <div className="w-14 h-14 mx-auto rounded-full overflow-hidden border border-white/50 shadow-lg">
              <img
                src={DISCO_BALL_IMG}
                alt="Disco ball motif"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <h3
              className={`font-serif-display font-bold leading-tight text-white ${
                compact ? 'text-xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {title}
            </h3>
            <p className="text-xs font-medium text-pink-100">{hostLine}</p>
          </div>
          <div className="space-y-1 text-[9px] sm:text-[10px] text-pink-100/90">
            <p className="font-bold tracking-wider uppercase text-white">{dateLabel}</p>
            <p>{venueLine}</p>
            <p className="text-pink-200">{rsvpLine}</p>
          </div>
        </div>
      </div>
    );
  }

  // Default: 'pink-bows' (Sacha's 18th Birthday card from PDF Pages 2 & 3)
  return (
    <div
      className={`relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#FDF9F5] text-[#9E2A45] select-none ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      {/* Delicate outer border with corner bows SVG */}
      <div className="relative w-full h-full border border-[#D47A8E]/70 rounded-lg p-3 flex flex-col items-center justify-between text-center">
        {/* Corner Ribbon Bows */}
        <svg viewBox="0 0 36 24" className="w-7 h-5 absolute -top-2 -left-2 text-[#B8435E]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 12c-6-7-14-6-12 0 1 4 8 2 12 0zm0 0c6-7 14-6 12 0-1 4-8 2-12 0zm-2 1l-5 8m7-8l5 8" />
        </svg>
        <svg viewBox="0 0 36 24" className="w-7 h-5 absolute -top-2 -right-2 text-[#B8435E]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 12c-6-7-14-6-12 0 1 4 8 2 12 0zm0 0c6-7 14-6 12 0-1 4-8 2-12 0zm-2 1l-5 8m7-8l5 8" />
        </svg>

        <p className="text-[8px] sm:text-[9px] tracking-[0.18em] uppercase text-[#B8435E] mt-1">
          {subtitle}
        </p>

        <div className="my-auto space-y-1.5">
          <h3
            className={`font-serif-display italic font-bold leading-none text-[#9E2A45] ${
              compact ? 'text-2xl' : 'text-3xl sm:text-[34px]'
            }`}
          >
            {title}
          </h3>
          {/* Birthday Cake Line-Art SVG */}
          <svg
            viewBox="0 0 80 54"
            className="w-16 h-11 mx-auto text-[#B8435E]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M22 25h36v12H22z" rx="2" />
            <path d="M16 37h48v10H16z" rx="2" />
            <path d="M22 30c3 2 6 0 9 2s6 0 9 2 6 0 9 2 6-1 9-1" />
            <path d="M30 25v-8m10 8v-9m10 9v-8" />
            <path d="M30 14c1-2 0-3 0-3s-1 1 0 3zm10-1c1-2 0-3 0-3s-1 1 0 3zm10 1c1-2 0-3 0-3s-1 1 0 3z" fill="currentColor" />
            <path d="M11 22l2 2m56-4l-2 2M14 48h52" strokeLinecap="round" />
          </svg>
          <p className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-[#8E2039] max-w-[190px] mx-auto leading-snug">
            {hostLine}
          </p>
        </div>

        <div className="space-y-0.5 text-[8px] sm:text-[9px] text-[#9E2A45]">
          <p className="font-bold tracking-wider uppercase">{dateLabel}</p>
          <p>{venueLine}</p>
          <p className="font-semibold">{rsvpLine}</p>
        </div>
      </div>
    </div>
  );
};
