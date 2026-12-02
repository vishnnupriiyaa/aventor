import React, { useState } from 'react';
import { Calendar, Check, MapPin, Sparkles } from 'lucide-react';
import { LOCAL_AUSTIN_EVENTS, LocalEventItem } from '../data/aventorData';

interface YourNextEventSlideProps {
  onBack: () => void;
  onPlanWithAvie: (preset: LocalEventItem) => void;
  onStartNewWithAvie: () => void;
}

export const YourNextEventSlide: React.FC<YourNextEventSlideProps> = ({
  onBack,
  onPlanWithAvie,
  onStartNewWithAvie,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Parties' | 'Tastings' | 'Galas'>('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const filteredEvents =
    categoryFilter === 'All'
      ? LOCAL_AUSTIN_EVENTS
      : LOCAL_AUSTIN_EVENTS.filter((item) => item.category === categoryFilter);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-8 px-4 sm:px-8 max-w-[1280px] mx-auto">
      <div className="bg-white/65 rounded-3xl p-6 sm:p-8 border border-white space-y-6">
        {/* PDF-matched Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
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
            <div>
              <h1 className="font-display-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-[#160C10] uppercase">
                YOUR NEXT EVENT!
              </h1>
              <p className="text-xs sm:text-sm font-medium text-[#5C122B]">
                Discover upcoming Austin socials, tastings &amp; venue showcases — or customize one with Avie AI.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="text-xs sm:text-sm font-extrabold tracking-wide uppercase text-[#5C122B] underline underline-offset-4 hover:text-[#7A1032] cursor-pointer whitespace-nowrap"
          >
            PRESS TO GO BACK
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#F49BB4]/60">
            {(['All', 'Parties', 'Tastings', 'Galas'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#FF4E8D] text-white shadow-xs'
                    : 'text-[#5C122B] hover:bg-[#FFF0F4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs font-bold text-[#7A1032]">
            {savedIds.length > 0
              ? `${savedIds.length} event${savedIds.length > 1 ? 's' : ''} saved to your wishlist`
              : 'Tap any event to RSVP or recreate its vibe with Avie'}
          </p>
        </div>

        {/* Main White Showcase Card (PDF Page 22 Style) */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 aventor-card-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.map((ev) => {
              const isSaved = savedIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="rounded-2xl overflow-hidden border border-[#FAD1DA] bg-[#FFF9FA] flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#FFF0F4]">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-[11px] font-bold text-[#FF4E8D]">
                        {ev.category} · {ev.tag}
                      </p>
                      <h2 className="font-serif-display font-bold text-lg text-[#160C10] leading-snug">
                        {ev.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#5C122B] flex items-center gap-1.5 pt-0.5">
                        <Calendar className="w-3.5 h-3.5 shrink-0 text-[#FF4E8D]" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="text-xs text-[#4A2531] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-[#7A1032]" />
                        <span>{ev.place}</span>
                      </p>
                      <p className="text-xs text-[#4A2531]/90 pt-1 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => onPlanWithAvie(ev)}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#7A1032] text-white text-xs font-bold hover:bg-[#5E0B26] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Plan Similar with Avie</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSaved(ev.id)}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 border ${
                        isSaved
                          ? 'bg-[#FF4E8D] text-white border-[#FF4E8D]'
                          : 'bg-white text-[#7A1032] border-[#F49BB4] hover:bg-[#FFF0F4]'
                      }`}
                    >
                      {isSaved && <Check className="w-3.5 h-3.5" />}
                      <span>{isSaved ? 'Saved to Next Events' : "I'm Interested"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA linking straight to New Event AI Generation */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 aventor-tile-shadow flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-center sm:text-left">
            <p className="font-serif-display font-bold text-xl text-[#160C10]">
              Want to create your own custom next event?
            </p>
            <p className="text-xs sm:text-sm text-[#4A2531]">
              Open Avie AI to generate a custom invitation, pick an Austin caterer, and invite friends.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewWithAvie}
            className="px-6 py-3 rounded-xl bg-[#FF4E8D] text-white text-sm font-bold shadow-sm hover:bg-[#E03572] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Create New Event with Avie AI
          </button>
        </div>
      </div>
    </section>
  );
};
