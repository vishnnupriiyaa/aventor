import React, { useState } from 'react';
import { Check, CheckSquare, MapPin, ShieldCheck, Square } from 'lucide-react';
import {
  AUSTIN_CATERERS,
  CATERING_SPREAD_IMG,
  GIFT_BASKET_IMG,
  GIFT_IDEAS_BY_EVENT,
  LOCAL_AUSTIN_EVENTS,
  SAMPLE_CONTACTS,
  VENUE_OPTIONS,
} from '../data/aventorData';
import { EventItem, WorkspacePanel } from '../types';

interface ExplorePanelsProps {
  panel: WorkspacePanel;
  activeEvent: EventItem;
  onBack: () => void;
  onUpdateEvent: (updated: EventItem) => void;
}

export const ExplorePanels: React.FC<ExplorePanelsProps> = ({
  panel,
  activeEvent,
  onBack,
  onUpdateEvent,
}) => {
  const [showDoneOverlay, setShowDoneOverlay] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [tastingBookedFor, setTastingBookedFor] = useState<string | null>(null);
  const [scamChecked, setScamChecked] = useState(true);

  const dayList =
    activeEvent.invitation.themeTone === 'grad-sunset'
      ? ['23', '24', '25', '26', '27', '28']
      : activeEvent.invitation.themeTone === 'sage-lace'
        ? ['17', '18', '19', '20', '21', '22']
        : ['11', '12', '13', '14', '15', '16'];

  const toggleContactInvite = (contactId: string) => {
    const exists = activeEvent.invitedContactIds.includes(contactId);
    const nextIds = exists
      ? activeEvent.invitedContactIds.filter((id) => id !== contactId)
      : [...activeEvent.invitedContactIds, contactId];
    onUpdateEvent({ ...activeEvent, invitedContactIds: nextIds });
  };

  const handleSaveNote = (day: string) => {
    onUpdateEvent({
      ...activeEvent,
      notes: {
        ...activeEvent.notes,
        [day]: noteDraft.trim(),
      },
    });
    setSelectedDay(null);
    setNoteDraft('');
  };

  const BackHeader = ({ title }: { title: string }) => (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h2 className="font-display-sans font-extrabold text-xl sm:text-2xl tracking-tight text-[#160C10] uppercase">
        {title}
      </h2>
      <button
        type="button"
        onClick={onBack}
        className="text-xs sm:text-sm font-extrabold tracking-wide uppercase text-[#5C122B] underline underline-offset-4 hover:text-[#7A1032] cursor-pointer"
      >
        PRESS TO GO BACK
      </button>
    </div>
  );

  // PDF Pages 7-12: Contacts + DONE overlay
  if (panel === 'contacts') {
    const eventLabel = activeEvent.invitation.eventType.toUpperCase();
    return (
      <div className="relative bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title={`PRESS TO INVITE TO THE ${eventLabel}:`} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left big Contacts card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 aventor-card-shadow flex flex-col items-center justify-center text-center gap-4 min-h-[280px]">
            <div className="w-20 h-20 rounded-full bg-[#160C10] text-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-11 h-11 fill-current">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
            </div>
            <p className="font-display-sans font-extrabold text-2xl text-[#160C10]">CONTACTS</p>
            <p className="text-xs font-semibold text-[#5C3A45]">
              {activeEvent.invitedContactIds.length} of {SAMPLE_CONTACTS.length} guests selected
            </p>
            <button
              type="button"
              onClick={() => setShowDoneOverlay(true)}
              className="mt-2 px-6 py-2.5 rounded-xl bg-[#FF6FA3] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#E0437E] transition-colors cursor-pointer"
            >
              Send Invitations
            </button>
          </div>

          {/* Right circular contact photo avatars */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 aventor-card-shadow">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {SAMPLE_CONTACTS.map((contact) => {
                const isInvited = activeEvent.invitedContactIds.includes(contact.id);
                return (
                  <button
                    key={contact.id}
                    type="button"
                    onClick={() => toggleContactInvite(contact.id)}
                    className="flex flex-col items-center text-center gap-2 group cursor-pointer"
                  >
                    <div
                      className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center font-serif-display font-bold text-xl text-[#5C122B] transition-transform group-hover:scale-105 ${
                        isInvited ? 'ring-4 ring-[#FF4E8D]' : 'ring-2 ring-[#FAD1DA]'
                      }`}
                      style={{ backgroundColor: contact.bgTint }}
                    >
                      {contact.initials}
                      {isInvited && (
                        <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#FF4E8D] text-white flex items-center justify-center shadow">
                          <Check className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#160C10]">{contact.name}</p>
                      <p className="text-[11px] text-[#5C3A45]">{contact.relation}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Celebratory DONE overlay from PDF Pages 8, 10, 12 */}
        {showDoneOverlay && (
          <div
            className="absolute inset-0 z-20 rounded-3xl bg-[#FAD1DA]/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center cursor-pointer"
            onClick={() => setShowDoneOverlay(false)}
          >
            <p className="font-display-sans font-black text-7xl sm:text-9xl tracking-tight text-[#FF7EB3] drop-shadow-[0_10px_24px_rgba(122,16,50,0.35)] border-b-8 border-[#FF7EB3] pb-2 px-6">
              DONE
            </p>
            <p className="mt-4 text-sm font-bold text-[#7A1032]">
              Invitations sent to {activeEvent.invitedContactIds.length} contacts! Click anywhere to
              continue.
            </p>
          </div>
        )}
      </div>
    );
  }

  // PDF Pages 13-15: Availability Month/Year Calendar
  if (panel === 'availability') {
    const [monthName, yearLabel] = activeEvent.invitation.monthYear.split(' ');
    return (
      <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title="AVAILABILITY CALENDAR" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-center space-y-2 py-4">
            <p className="font-serif-display font-bold text-5xl sm:text-6xl text-[#160C10]">
              {monthName || 'September'}
            </p>
            <p className="font-serif-display font-bold text-4xl sm:text-5xl text-[#160C10]">
              {yearLabel || '2029'}
            </p>
            <p className="text-xs font-semibold text-[#5C122B] pt-2">
              Click any date row to schedule tasks for {activeEvent.name}
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 aventor-card-shadow space-y-3">
            {dayList.map((day) => {
              const existingNote = activeEvent.notes[day];
              const isEditing = selectedDay === day;
              return (
                <div key={day} className="flex items-stretch gap-3">
                  <div className="w-16 shrink-0 bg-[#F3A8A8] rounded-md flex items-center justify-center font-serif-display font-bold text-2xl sm:text-3xl text-[#160C10]">
                    {day}
                  </div>
                  <div className="flex-1 bg-[#FAD1D6] rounded-md px-4 py-2.5 flex items-center justify-between gap-3">
                    {isEditing ? (
                      <div className="flex-1 flex items-center gap-2">
                        <input
                          type="text"
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Add milestone or venue hold..."
                          className="flex-1 px-3 py-1.5 rounded-lg bg-white text-sm text-[#160C10] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveNote(day)}
                          className="px-3 py-1.5 rounded-lg bg-[#7A1032] text-white text-xs font-bold cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <>
                        <span className="text-sm font-medium text-[#2D141C]">
                          {existingNote || 'Available — tap to add event note'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDay(day);
                            setNoteDraft(existingNote || '');
                          }}
                          className="text-xs font-bold text-[#7A1032] hover:underline cursor-pointer shrink-0"
                        >
                          {existingNote ? 'Edit' : 'Add Note'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // PDF Pages 16-18: Venues
  if (panel === 'venues') {
    return (
      <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title="WHAT VENUES ARE WE THINKING?" />

        <div className="bg-white rounded-3xl p-5 sm:p-7 aventor-card-shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VENUE_OPTIONS.map((venue) => {
              const isSelected = activeEvent.selectedVenue === venue.name;
              return (
                <div
                  key={venue.id}
                  className={`rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                    isSelected ? 'border-[#FF4E8D] ring-2 ring-[#FF4E8D]/40' : 'border-[#FAD1DA]'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF0F4]">
                      <img
                        src={venue.image}
                        alt={venue.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h3 className="font-serif-display font-bold text-lg text-[#160C10]">
                        {venue.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#7A1032] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>
                          {venue.location} · {venue.capacity}
                        </span>
                      </p>
                      <p className="text-xs text-[#4A2531]">{venue.vibe}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateEvent({
                          ...activeEvent,
                          selectedVenue: venue.name,
                          invitation: { ...activeEvent.invitation, venueLine: venue.name },
                        })
                      }
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#7A1032] text-white'
                          : 'bg-[#FFF0F4] text-[#7A1032] hover:bg-[#FAD1DA]'
                      }`}
                    >
                      {isSelected ? 'Selected Venue' : 'Select This Venue'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // PDF Page 6: Catering Businesses in Austin + Book Testing + Scam Protocol
  if (panel === 'catering') {
    return (
      <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title="CATERING BUSINESSES IN AUSTIN:" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* 3x3 Austin Caterer Grid */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {AUSTIN_CATERERS.map((cat) => {
                const isSelected = activeEvent.selectedCaterer === cat.name;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onUpdateEvent({ ...activeEvent, selectedCaterer: cat.name })}
                    className={`bg-white rounded-2xl p-3 aventor-tile-shadow text-left transition-transform hover:-translate-y-0.5 cursor-pointer border ${
                      isSelected ? 'border-[#FF4E8D] ring-2 ring-[#FF4E8D]/30' : 'border-transparent'
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2.5 bg-[#FFF0F4] flex items-center justify-center relative">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center p-2 text-center text-white"
                          style={{
                            background: `linear-gradient(135deg, ${cat.accentColor}, #FF7EB3)`,
                          }}
                        >
                          <span className="font-serif-display font-bold text-sm leading-tight">
                            {cat.name}
                          </span>
                          <span className="text-[10px] opacity-90 mt-1">{cat.neighborhood}</span>
                        </div>
                      )}
                    </div>
                    <p className="font-display-sans font-extrabold text-[11px] uppercase tracking-tight text-[#160C10] truncate">
                      {cat.name}
                    </p>
                    <p className="text-[11px] text-[#5C3A45] truncate">{cat.specialty}</p>
                    <p className="font-mono-tabular text-[11px] font-semibold text-[#7A1032] mt-0.5">
                      {cat.priceRange}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* WANT TO TRY: BOOK TESTING! bar from PDF Page 6 */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="font-display-sans font-extrabold text-base uppercase text-[#160C10]">
                WANT TO TRY:
              </span>
              <div className="flex-1 min-w-[200px] h-10 rounded-full bg-[#FF6FA3] flex items-center px-4 text-xs font-bold text-white">
                {tastingBookedFor
                  ? `Tasting requested with ${tastingBookedFor}!`
                  : `Selected: ${activeEvent.selectedCaterer || 'The Peached Tortilla Catering'}`}
              </div>
              <button
                type="button"
                onClick={() =>
                  setTastingBookedFor(
                    activeEvent.selectedCaterer || 'The Peached Tortilla Catering'
                  )
                }
                className="w-16 h-16 rounded-full bg-[#FF4E8D] text-white text-[10px] font-extrabold uppercase leading-tight flex items-center justify-center text-center shadow-md hover:bg-[#E03572] transition-colors cursor-pointer shrink-0"
              >
                BOOK TESTING!
              </button>
            </div>
          </div>

          {/* Right Aventor Scam Protocol Card from PDF Page 6 */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 aventor-card-shadow space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7A1032]">
              <ShieldCheck className="w-4 h-4 text-[#FF4E8D]" />
              <span>Verified Marketplace</span>
            </div>
            <h3 className="font-display-sans font-extrabold text-xl text-[#160C10]">
              AVENTOR SCAM PROTOCOL
            </h3>
            <p className="font-serif-display text-base sm:text-lg text-[#2D141C] leading-relaxed">
              Aventor doesn&rsquo;t allow the usage of scams to ensure a seamless, stress-free user
              experience. By checking this box, a Scam Checker will be run on your business. If
              your business passes the checker, you are free to add your business to Aventor.
            </p>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-bold text-[#7A1032]">
                {scamChecked ? 'All 9 Austin caterers verified.' : 'Scam checker paused.'}
              </span>
              <button
                type="button"
                onClick={() => setScamChecked((prev) => !prev)}
                className="text-[#160C10] cursor-pointer"
                aria-label="Toggle Scam Protocol Verification"
              >
                {scamChecked ? (
                  <CheckSquare className="w-9 h-9" />
                ) : (
                  <Square className="w-9 h-9" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PDF Pages 23-25: Gift Ideas
  if (panel === 'gifts') {
    const gifts =
      GIFT_IDEAS_BY_EVENT[activeEvent.invitation.themeTone] || GIFT_IDEAS_BY_EVENT['pink-bows'];
    return (
      <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title="GIFT IDEAS!" />

        <div className="bg-white rounded-3xl p-5 sm:p-7 aventor-card-shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gifts.map((gift, idx) => (
              <div
                key={gift.title}
                className="rounded-2xl overflow-hidden border border-[#FAD1DA] bg-[#FFF9FA] flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAD1DA]/40">
                  {gift.image ? (
                    <img
                      src={gift.image}
                      alt={gift.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFE0EA] to-[#FFC4D2]">
                      <img
                        src={GIFT_BASKET_IMG}
                        alt={gift.title}
                        referrerPolicy="no-referrer"
                        className="w-24 h-24 rounded-2xl object-cover shadow mb-2"
                      />
                      <span className="text-xs font-bold text-[#7A1032]">Curated Pick #{idx + 1}</span>
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-display font-bold text-lg text-[#160C10]">
                      {gift.title}
                    </h3>
                    <p className="text-xs text-[#4A2531] mt-1">{gift.subtitle}</p>
                  </div>
                  <p className="font-mono-tabular text-sm font-bold text-[#7A1032] pt-2">
                    {gift.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PDF Pages 19-21: Decor & Food Inspiration
  if (panel === 'decor') {
    return (
      <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
        <BackHeader title="WHAT FOOD & DECOR ARE WE THINKING?" />
        <div className="bg-white rounded-3xl p-5 sm:p-7 aventor-card-shadow grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl overflow-hidden border border-[#FAD1DA]">
            <img
              src={CATERING_SPREAD_IMG}
              alt="Candlelit grazing table"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <h3 className="font-serif-display font-bold text-lg text-[#160C10]">
                Candlelit Grazing &amp; Floral Tablescapes
              </h3>
              <p className="text-xs text-[#4A2531] mt-1">
                Warm brass chafing dishes, tapered candles, and artisan charcuterie tiers.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#FAD1DA]">
            <img
              src={VENUE_OPTIONS[0].image}
              alt="Draped fairy lights"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <h3 className="font-serif-display font-bold text-lg text-[#160C10]">
                Sheer Ceiling Drapes &amp; Chandeliers
              </h3>
              <p className="text-xs text-[#4A2531] mt-1">
                Soft ivory canopy swags paired with warm fairy-light garlands.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#FAD1DA]">
            <img
              src={GIFT_BASKET_IMG}
              alt="Blush ribbon & rose tablescape"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <h3 className="font-serif-display font-bold text-lg text-[#160C10]">
                Blush Satin Bows &amp; Keepsake Favors
              </h3>
              <p className="text-xs text-[#4A2531] mt-1">
                Coordinated pastel florals, satin ribbons, and personalized guest favors.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PDF Page 22: Events Near Me
  return (
    <div className="bg-white/60 rounded-3xl p-6 sm:p-8 border border-white">
      <BackHeader title="YOUR NEXT EVENT! · EVENTS NEAR ME" />
      <div className="bg-white rounded-3xl p-5 sm:p-7 aventor-card-shadow grid grid-cols-1 md:grid-cols-3 gap-6">
        {LOCAL_AUSTIN_EVENTS.map((ev) => (
          <div key={ev.id} className="rounded-2xl overflow-hidden border border-[#FAD1DA]">
            <div className="aspect-[4/3] overflow-hidden bg-[#FFF0F4]">
              <img
                src={ev.image}
                alt={ev.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-xs font-bold text-[#FF4E8D]">{ev.tag}</p>
              <h3 className="font-serif-display font-bold text-lg text-[#160C10]">{ev.title}</h3>
              <p className="text-xs font-semibold text-[#5C122B]">{ev.date}</p>
              <p className="text-xs text-[#4A2531]">{ev.place}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
