import React from 'react';
import { ArrowRight, Plus, Sparkles } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/aventorData';
import { EventItem, LanguageOption, PageView, PlanTier, UserProfile } from '../types';
import { AventorScallopedLogo } from './AventorEmblem';
import { InvitationCard } from './InvitationCard';
import { PricingAndScamSection } from './PricingAndScamSection';

interface HomePageProps {
  events: EventItem[];
  user: UserProfile | null;
  foundingVendorsCount: number;
  onOpenEventInAi: (eventId: string) => void;
  onStartNewEventInAi: () => void;
  onNavigate: (page: PageView) => void;
  onSelectOtherLanguage: (lang: LanguageOption) => void;
  onSelectPlan: (tier: PlanTier) => Promise<void> | void;
  onNavigateToSignupWithTier: (tier: PlanTier) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  events,
  user,
  foundingVendorsCount,
  onOpenEventInAi,
  onStartNewEventInAi,
  onNavigate,
  onSelectOtherLanguage,
  onSelectPlan,
  onNavigateToSignupWithTier,
}) => {
  const displayName = user?.name.split(' ')[0];

  return (
    <div className="pb-14">
      {/* Section 1: PDF Page 2 Active Events Hero */}
      <section className="py-10 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="space-y-1.5">
            <h1 className="font-serif-display font-bold text-3xl sm:text-5xl text-[#160C10] text-balance">
              {displayName
                ? `Ready to get back to planning, ${displayName}?`
                : 'Ready to get back to planning?'}
            </h1>
            <p className="font-display-sans font-extrabold text-sm sm:text-base tracking-wide text-[#160C10] uppercase pt-2">
              ACTIVE EVENTS:
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('next-event')}
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#5C122B] hover:text-[#7A1032] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {/* Colorful party balloons mini SVG matching PDF Page 2 */}
              <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
                <ellipse cx="13" cy="12" rx="6" ry="7.5" fill="#160C10" />
                <ellipse cx="23" cy="11" rx="6" ry="7.5" fill="#F59E0B" />
                <ellipse cx="18" cy="15" rx="6" ry="7.5" fill="#3B82F6" />
                <path
                  d="M13 20c1 4 2 8 4 12M23 19c-1 4-3 8-5 13M18 23v10"
                  stroke="#9CA3AF"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
              <span>Your NEXT event</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ai')}
              className="px-5 py-2.5 rounded-xl bg-[#7A1032] text-white text-sm font-bold shadow-sm hover:bg-[#5E0B26] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Open Avie AI
            </button>
          </div>
        </div>

        {/* 3 Active Event Cards + '+' Card (PDF Page 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_130px] gap-6 items-stretch">
          {events
            .filter((e) => e.id !== 'evt-new-draft')
            .slice(0, 3)
            .map((evt) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => onOpenEventInAi(evt.id)}
                className="bg-white rounded-3xl p-4 aventor-card-shadow text-left hover:-translate-y-1 transition-transform duration-150 cursor-pointer group flex flex-col justify-between"
              >
                <InvitationCard invitation={evt.invitation} compact />
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-display-sans font-extrabold text-sm text-[#160C10] group-hover:text-[#7A1032]">
                      {evt.name}
                    </p>
                    <p className="text-xs text-[#5C3A45]">
                      {evt.invitation.monthYear} · {evt.invitedContactIds.length} invited
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#FFF0F4] text-[#FF4E8D] flex items-center justify-center group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}

          {/* '+' Create New Event Card -> straight to Avie AI generation tab */}
          <button
            type="button"
            onClick={onStartNewEventInAi}
            aria-label="Create new event with Avie AI"
            className="h-full min-h-[140px] rounded-3xl bg-white/60 border-2 border-dashed border-white hover:bg-white hover:border-[#FF4E8D] transition-all flex flex-col items-center justify-center gap-2 p-4 cursor-pointer group"
          >
            <span className="w-12 h-12 rounded-full bg-white text-[#7A1032] shadow-sm flex items-center justify-center group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors">
              <Plus className="w-7 h-7 stroke-[3]" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wide text-[#7A1032] text-center">
              New Event
            </span>
          </button>
        </div>
      </section>

      {/* Section 2: Avie AI Assistant Feature Spotlight (PDF Pages 3-5) */}
      <section className="py-8 px-4 sm:px-8 max-w-[1200px] mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 aventor-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <AventorScallopedLogo size={235} />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FF4E8D]">
              <Sparkles className="w-4 h-4" />
              <span>AI Event &amp; Invitation Studio</span>
            </div>
            <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-[#160C10] text-balance">
              Meet Avie, your Avent Assistant
            </h2>
            <p className="text-sm sm:text-base text-[#4A2531] leading-relaxed">
              Tell Avie your Event Type, Theme, and Details—and watch custom invitations, Austin
              catering picks, venue matches, gift ideas, and guest invite lists come together in
              seconds.
            </p>
            <div className="bg-[#FFF5F7] rounded-2xl p-4 border border-[#F49BB4]/60 text-xs sm:text-sm text-[#5C122B] space-y-1">
              <p>
                <strong>Event Type:</strong> Birthday Party, Grad Party, Wedding, or Disco Gala
              </p>
              <p>
                <strong>Theme:</strong> Girly pink bows, chic sunset grad, or vintage sage lace
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('ai')}
                className="px-6 py-3 rounded-xl bg-[#FF4E8D] text-white text-sm font-bold shadow-sm hover:bg-[#E03572] transition-colors cursor-pointer whitespace-nowrap"
              >
                Launch Avie AI Assistant
              </button>
              {!user && (
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="px-6 py-3 rounded-xl bg-[#FFF0F4] text-[#7A1032] border border-[#F49BB4] text-sm font-bold hover:bg-[#FAD1DA] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Create Free Account
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Multilingual Selector Preview (PDF Pages 1 & 27) */}
      <section className="py-10 px-4 sm:px-8 max-w-[1200px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#7A1032]">
              Multilingual Experience
            </p>
            <h2 className="font-serif-display font-bold text-3xl text-[#160C10]">
              Choose Your Language
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('languages')}
            className="text-sm font-bold text-[#7A1032] underline underline-offset-4 hover:text-[#160C10] cursor-pointer self-start sm:self-auto"
          >
            Open Full Language Screen
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {LANGUAGE_OPTIONS.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() =>
                lang.isEnglish ? onNavigate('ai') : onSelectOtherLanguage(lang)
              }
              className="bg-white rounded-2xl p-4 aventor-tile-shadow flex flex-col items-center justify-between text-center hover:-translate-y-0.5 transition-transform cursor-pointer group min-h-[148px]"
            >
              <div className="space-y-1" dir={lang.rtl ? 'rtl' : 'ltr'}>
                <p className="font-display-sans font-extrabold text-2xl text-[#7A1032]">
                  {lang.greeting}
                </p>
                <p className="text-[11px] font-bold text-[#B0184D] leading-snug line-clamp-2">
                  {lang.cta}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between w-full pt-2 border-t border-[#FAD1DA]/60">
                <span className="text-[11px] font-semibold text-[#5C3A45]">{lang.name}</span>
                <span className="w-7 h-7 rounded-full border border-[#FF4E8D] text-[#FF4E8D] flex items-center justify-center group-hover:bg-[#FF4E8D] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 4: B2C & B2B Pricing + Aventor Scam Protocol */}
      <PricingAndScamSection
        user={user}
        foundingVendorsCount={foundingVendorsCount}
        onSelectPlan={onSelectPlan}
        onNavigateToSignupWithTier={onNavigateToSignupWithTier}
      />
    </div>
  );
};
