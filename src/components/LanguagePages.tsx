import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/aventorData';
import { LanguageOption } from '../types';
import { AventorScallopedLogo, AventorWordmark } from './AventorEmblem';

interface LanguageSelectorPageProps {
  onSelectEnglish: () => void;
  onSelectOtherLanguage: (lang: LanguageOption) => void;
}

export const LanguageSelectorPage: React.FC<LanguageSelectorPageProps> = ({
  onSelectEnglish,
  onSelectOtherLanguage,
}) => {
  const english = LANGUAGE_OPTIONS[0];
  const others = LANGUAGE_OPTIONS.slice(1, 7); // Exact 6 cards from PDF Page 1
  const extraLanguages = LANGUAGE_OPTIONS.slice(7);

  return (
    <section className="aventor-confetti-bg min-h-[calc(100vh-72px)] py-10 px-4 sm:px-8 flex flex-col justify-center">
      <div className="max-w-[1160px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left column: Aventor brand pill box + Tall Hello card (PDF Page 1) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <div className="bg-[#FFC1D0]/85 border border-white/60 rounded-2xl px-5 py-4 flex items-center justify-center shadow-sm">
              <AventorWordmark onClick={onSelectEnglish} size="md" />
            </div>

            <button
              type="button"
              onClick={onSelectEnglish}
              className="flex-1 bg-white rounded-2xl p-6 sm:p-7 aventor-card-shadow flex flex-col items-center justify-between text-center hover:-translate-y-1 transition-transform duration-150 cursor-pointer group min-h-[320px]"
            >
              <div className="pt-4 space-y-2">
                <h1 className="font-serif-display font-bold text-5xl text-[#7A1032]">
                  {english.greeting}
                </h1>
                <p className="text-sm sm:text-base font-bold text-[#B0184D] leading-snug">
                  {english.cta}
                </p>
              </div>
              <span className="w-12 h-12 rounded-full border-2 border-[#FF4E8D] text-[#FF4E8D] flex items-center justify-center group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors">
                <ArrowRight className="w-6 h-6" />
              </span>
            </button>
          </div>

          {/* Right 3x2 grid of other languages (PDF Page 1) */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectOtherLanguage(lang)}
                  className="bg-white rounded-2xl p-6 aventor-card-shadow flex flex-col items-center justify-between text-center hover:-translate-y-1 transition-transform duration-150 cursor-pointer group min-h-[210px]"
                >
                  <div className="space-y-2 pt-1" dir={lang.rtl ? 'rtl' : 'ltr'}>
                    <p className="font-display-sans font-extrabold text-3xl sm:text-4xl text-[#7A1032]">
                      {lang.greeting}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#B0184D] leading-snug max-w-[200px] mx-auto">
                      {lang.cta}
                    </p>
                    <p className="text-[11px] font-medium text-[#7A1032]/65">
                      {lang.name}
                    </p>
                  </div>
                  <span className="mt-4 w-11 h-11 rounded-full border-2 border-[#FF4E8D] text-[#FF4E8D] flex items-center justify-center group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
              ))}
            </div>

            {/* Additional languages row */}
            {extraLanguages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {extraLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onSelectOtherLanguage(lang)}
                    className="bg-white/95 rounded-2xl px-6 py-4 aventor-tile-shadow flex items-center justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-150 cursor-pointer group"
                  >
                    <div className="text-left">
                      <p className="font-display-sans font-extrabold text-2xl text-[#7A1032]">
                        {lang.greeting}{' '}
                        <span className="text-xs font-semibold text-[#7A1032]/70 ml-1">
                          {lang.name}
                        </span>
                      </p>
                      <p className="text-xs font-semibold text-[#B0184D]">{lang.cta}</p>
                    </div>
                    <span className="w-10 h-10 rounded-full border-2 border-[#FF4E8D] text-[#FF4E8D] flex items-center justify-center shrink-0 group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface LanguageDemoNoticePageProps {
  selectedLanguage: LanguageOption | null;
  onBackToHome: () => void;
  onBackToLanguages: () => void;
}

export const LanguageDemoNoticePage: React.FC<LanguageDemoNoticePageProps> = ({
  selectedLanguage,
  onBackToHome,
  onBackToLanguages,
}) => {
  return (
    <section className="bg-[#FAD1DA] min-h-[calc(100vh-72px)] py-10 px-4 sm:px-10 flex flex-col">
      <div className="max-w-[1160px] mx-auto w-full flex justify-end gap-6 text-sm font-semibold">
        <button
          type="button"
          onClick={onBackToLanguages}
          className="text-[#5C122B] underline underline-offset-4 hover:text-[#7A1032] cursor-pointer"
        >
          Choose Another Language
        </button>
        <button
          type="button"
          onClick={onBackToHome}
          className="text-[#160C10] underline underline-offset-4 hover:text-[#7A1032] cursor-pointer"
        >
          Back to Home
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center py-8 gap-8">
        <AventorScallopedLogo size={290} />

        <div className="space-y-3 max-w-2xl">
          {selectedLanguage && (
            <p className="text-sm font-semibold text-[#7A1032]">
              Selected: {selectedLanguage.name} ({selectedLanguage.greeting})
            </p>
          )}
          <h1 className="font-display-sans font-extrabold text-2xl sm:text-4xl text-[#160C10] tracking-tight text-balance">
            For demonstration purposes only English is available!
          </h1>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBackToHome}
              className="px-6 py-3 rounded-xl bg-[#7A1032] text-white text-sm font-bold shadow-sm hover:bg-[#5E0B26] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Continue in English
            </button>
            <button
              type="button"
              onClick={onBackToLanguages}
              className="px-6 py-3 rounded-xl bg-white text-[#7A1032] text-sm font-bold shadow-sm hover:bg-[#FFF5F7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              View All Languages
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
