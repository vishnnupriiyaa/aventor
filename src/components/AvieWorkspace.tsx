import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Copy,
  HelpCircle,
  Mail,
  MapPin,
  Mic,
  Plus,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  User as UserIcon,
  Utensils,
  Gift,
} from 'lucide-react';
import { LocalEventItem } from '../data/aventorData';
import { ChatMessage, EventItem, UserProfile, WorkspacePanel } from '../types';
import { DiscoBallIcon } from './AventorEmblem';
import { ExplorePanels } from './ExplorePanels';
import { InvitationCard } from './InvitationCard';

interface AvieWorkspaceProps {
  events: EventItem[];
  activeEventId: string;
  onSelectEvent: (id: string) => void;
  onUpdateEvent: (updated: EventItem) => void;
  onSaveNewEvent: (newEvent: EventItem) => Promise<void> | void;
  onStartNewEvent?: () => void;
  onPlanFromNextEvent?: (preset: LocalEventItem) => void;
  pendingAiPrompt?: string | null;
  onClearPendingPrompt?: () => void;
  user: UserProfile | null;
  initialPanel?: WorkspacePanel;
}

const QUICK_PROMPTS = [
  'Birthday Party: Girly with pink bows, cake, and sparkles',
  'Grad Party: Chic modern senior portrait vibe with dark tones',
  'Wedding Reception: Deep sage green, vintage lace, romantic',
  'Disco Gala: Mirrorball glam rooftop party in Austin',
];

export const AvieWorkspace: React.FC<AvieWorkspaceProps> = ({
  events,
  activeEventId,
  onSelectEvent,
  onUpdateEvent,
  onSaveNewEvent,
  onStartNewEvent,
  onPlanFromNextEvent,
  pendingAiPrompt,
  onClearPendingPrompt,
  user,
  initialPanel = 'avie',
}) => {
  const activeEvent = events.find((e) => e.id === activeEventId) || events[0];
  const isNewDraft = activeEvent.id === 'evt-new-draft';
  const [activePanel, setActivePanel] = useState<WorkspacePanel>(initialPanel);
  const [inputValue, setInputValue] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string>('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [likedMsgIds, setLikedMsgIds] = useState<Record<string, 'up' | 'down'>>({});
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const triggeredPromptRef = useRef<string | null>(null);

  const displayName = user?.name.split(' ')[0] || 'Guest';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'avie-welcome',
      sender: 'avie',
      text: isNewDraft
        ? `Hi ${displayName}! Let's design a brand-new event from scratch with Avie AI. Tell me what you're celebrating below:\n\nEvent Type:\nTheme:\nInformation to include:`
        : `Welcome back ${displayName}, I'm Avie, your Avent Assistant! What event are we feeling today, so I can generate you a template!\n\nEvent Type:\nTheme:\nInformation to include:`,
    },
  ]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, loadingAi, aiError]);

  useEffect(() => {
    if (pendingAiPrompt && triggeredPromptRef.current !== pendingAiPrompt) {
      triggeredPromptRef.current = pendingAiPrompt;
      setActivePanel('avie');
      sendToAvie(pendingAiPrompt, 'chat');
      onClearPendingPrompt?.();
    }
  }, [pendingAiPrompt]);

  const sendToAvie = async (promptText: string, mode: 'chat' | 'regenerate' = 'chat') => {
    if (!promptText.trim() || loadingAi) return;
    setAiError(null);
    setLastPrompt(promptText.trim());
    setLoadingAi(true);

    if (mode === 'chat') {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: promptText.trim() },
      ]);
      setInputValue('');
    }

    try {
      const res = await fetch('/api/avie/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText.trim(),
          currentInvitation: activeEvent.invitation,
          userName: displayName,
          mode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Avie AI could not generate a response right now.');
        return;
      }

      if (data.invitation) {
        onUpdateEvent({
          ...activeEvent,
          invitation: data.invitation,
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'avie',
          text: data.reply || 'Here is your updated invitation template!',
          suggestions: Array.isArray(data.suggestions) ? data.suggestions : undefined,
        },
      ]);
    } catch {
      setAiError('Network error while connecting to Avie AI.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSaveAsNew = async () => {
    const newEvent: EventItem = {
      ...activeEvent,
      id: `evt-ai-${Date.now()}`,
      name: `${activeEvent.invitation.title} (${activeEvent.invitation.eventType})`,
    };
    await onSaveNewEvent(newEvent);
    setSavedToast(`Saved "${newEvent.name}" to your Active Events!`);
    setTimeout(() => setSavedToast(null), 3500);
  };

  const tiles: Array<{
    id: WorkspacePanel;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'contacts',
      label: 'CONTACTS',
      icon: <UserIcon className="w-8 h-8 fill-[#160C10] text-[#160C10]" />,
    },
    {
      id: 'availability',
      label: 'AVAILABILITY',
      icon: <Calendar className="w-8 h-8 text-[#160C10]" />,
    },
    {
      id: 'venues',
      label: 'VENUES',
      icon: <MapPin className="w-8 h-8 text-[#DC2626] fill-[#DC2626]/20" />,
    },
    {
      id: 'catering',
      label: 'CATERING',
      icon: <Utensils className="w-8 h-8 text-[#160C10]" />,
    },
    {
      id: 'gifts',
      label: 'GIFTS',
      icon: <Gift className="w-8 h-8 text-[#160C10]" />,
    },
    {
      id: 'invitation',
      label: 'INVITATION',
      icon: <Mail className="w-8 h-8 text-[#160C10]" />,
    },
    {
      id: 'decor',
      label: 'DECOR',
      icon: <Sparkles className="w-8 h-8 text-[#160C10]" />,
    },
    {
      id: 'avie',
      label: 'AVIE',
      icon: <DiscoBallIcon size={34} />,
    },
    {
      id: 'events-near-me',
      label: 'EVENTS NEAR ME',
      icon: <HelpCircle className="w-8 h-8 text-[#160C10]" />,
    },
  ];

  return (
    <section className="py-8 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-6">
      {/* Top Event Selector Header (PDF Pages 3-5) */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-[#160C10] uppercase">
            READY TO GET BACK TO PLANNING?
          </h1>
          <p className="font-display-sans font-extrabold text-sm tracking-wide text-[#5C122B] uppercase">
            ACTIVE EVENT: <span className="text-[#160C10]">{activeEvent.name}</span>
          </p>
        </div>

        {/* Event switcher tabs + New Event button */}
        <div className="flex flex-wrap items-center gap-2">
          {events.map((evt) => (
            <button
              key={evt.id}
              type="button"
              onClick={() => onSelectEvent(evt.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                evt.id === activeEvent.id
                  ? 'bg-[#7A1032] text-white shadow-sm'
                  : 'bg-white text-[#5C122B] hover:bg-[#FFF0F4]'
              }`}
            >
              {evt.name}
            </button>
          ))}
          {onStartNewEvent && !isNewDraft && (
            <button
              type="button"
              onClick={() => {
                setActivePanel('avie');
                onStartNewEvent();
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF4E8D] text-white hover:bg-[#E03572] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Event</span>
            </button>
          )}
        </div>
      </div>

      {savedToast && (
        <div className="bg-white rounded-xl px-4 py-3 border border-[#FF4E8D] text-sm font-bold text-[#7A1032] shadow-sm">
          {savedToast}
        </div>
      )}

      {/* Sub-panel drawer view when user clicks any tile other than avie/invitation */}
      {activePanel !== 'avie' && activePanel !== 'invitation' ? (
        <ExplorePanels
          panel={activePanel}
          activeEvent={activeEvent}
          onBack={() => setActivePanel('avie')}
          onUpdateEvent={onUpdateEvent}
          onPlanWithAvie={(preset) => {
            setActivePanel('avie');
            if (onPlanFromNextEvent) {
              onPlanFromNextEvent(preset);
            } else {
              sendToAvie(preset.aiPrompt, 'chat');
            }
          }}
          onStartNewWithAvie={() => {
            setActivePanel('avie');
            onStartNewEvent?.();
          }}
        />
      ) : (
        /* Main 3-Column PDF Workspace: Avie Chat | Live Invitation Card | 3x3 Continue Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Column 1: Avie AI Assistant Pink Chat Box (PDF Pages 3-5) */}
          <div className="lg:col-span-5 bg-[#F8B6CD]/45 border-2 border-[#FF6FA3] rounded-[32px] p-4 sm:p-5 flex flex-col justify-between min-h-[520px]">
            <div ref={chatScrollRef} className="space-y-3 overflow-y-auto max-h-[380px] pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.sender === 'avie'
                      ? 'bg-transparent text-[#4A2531]'
                      : 'bg-white/95 text-[#160C10] ml-6 shadow-xs border border-white'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#F49BB4]/50 space-y-1">
                      <p className="text-[11px] font-bold text-[#7A1032]">Avie&rsquo;s Planning Tips:</p>
                      {msg.suggestions.map((tip) => (
                        <p key={tip} className="text-xs text-[#5C122B]">
                          • {tip}
                        </p>
                      ))}
                    </div>
                  )}
                  {msg.sender === 'avie' && (
                    <div className="mt-2 flex items-center gap-2.5 text-[#7A1032]/60">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(msg.text);
                          setCopiedMsgId(msg.id);
                          setTimeout(() => setCopiedMsgId(null), 1500);
                        }}
                        className="hover:text-[#7A1032] transition-colors cursor-pointer inline-flex items-center gap-1 text-[11px]"
                        aria-label="Copy Avie message"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copiedMsgId === msg.id && <span>Copied</span>}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLikedMsgIds((prev) => ({ ...prev, [msg.id]: 'up' }))}
                        className={`hover:text-[#7A1032] transition-colors cursor-pointer ${
                          likedMsgIds[msg.id] === 'up' ? 'text-[#7A1032]' : ''
                        }`}
                        aria-label="Thumbs up"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLikedMsgIds((prev) => ({ ...prev, [msg.id]: 'down' }))}
                        className={`hover:text-[#7A1032] transition-colors cursor-pointer ${
                          likedMsgIds[msg.id] === 'down' ? 'text-[#7A1032]' : ''
                        }`}
                        aria-label="Thumbs down"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {loadingAi && (
                <div className="bg-white/70 rounded-2xl p-3 text-xs font-semibold text-[#7A1032]">
                  Avie is crafting your custom template...
                </div>
              )}

              {aiError && (
                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-xs font-semibold text-rose-900 flex items-center justify-between gap-3">
                  <span>{aiError}</span>
                  {lastPrompt && (
                    <button
                      type="button"
                      onClick={() => sendToAvie(lastPrompt, 'chat')}
                      className="px-2.5 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold shrink-0 cursor-pointer hover:bg-rose-800"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="pt-3 space-y-2.5">
              {/* Quick prompt buttons */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loadingAi}
                    onClick={() => sendToAvie(q, 'chat')}
                    className="px-2.5 py-1 rounded-lg bg-white/85 hover:bg-white text-[11px] font-semibold text-[#7A1032] border border-[#F49BB4]/60 transition-colors cursor-pointer text-left"
                  >
                    {q.split(':')[0]}
                  </button>
                ))}
              </div>

              {/* Search/Chat input bar matching PDF Pages 3-5 */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendToAvie(inputValue, 'chat');
                }}
                className="flex items-center gap-2 bg-white rounded-full border border-[#160C10] px-3.5 py-2 shadow-xs"
              >
                <Search className="w-4 h-4 text-[#160C10] shrink-0" />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Describe event type, theme & details..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-[#160C10] placeholder:text-[#7A1032]/50 focus:outline-none"
                />
                <Mic className="w-4 h-4 text-[#5C122B]/60 shrink-0 hidden sm:block" />
                <button
                  type="submit"
                  disabled={loadingAi || !inputValue.trim()}
                  className="w-7 h-7 rounded-full bg-[#FF4E8D] text-white flex items-center justify-center hover:bg-[#E03572] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                  aria-label="Send to Avie"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Live Invitation Preview + Pink Circular Regenerate Button */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center gap-4">
            <div className="relative w-full max-w-[290px] bg-white rounded-3xl p-3.5 aventor-card-shadow">
              <InvitationCard invitation={activeEvent.invitation} />

              {/* Signature pink circular regenerate arrow from PDF Pages 3-5 */}
              <button
                type="button"
                disabled={loadingAi}
                onClick={() =>
                  sendToAvie(
                    `Create a fresh creative variation for ${activeEvent.invitation.eventType} keeping core details: ${activeEvent.invitation.hostLine}`,
                    'regenerate'
                  )
                }
                title="Regenerate template with Avie AI"
                aria-label="Regenerate invitation template"
                className="absolute -bottom-3 -left-3 w-12 h-12 rounded-full bg-white border-4 border-[#FF85B3] text-[#FF4E8D] flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-6 h-6 ${loadingAi ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSaveAsNew}
              className="px-4 py-2 rounded-xl bg-white text-[#7A1032] text-xs font-bold shadow-sm hover:bg-[#FFF0F4] transition-colors cursor-pointer border border-[#F49BB4]"
            >
              Save as New Active Event
            </button>
          </div>

          {/* Column 3: CONTINUE 3x3 White Tile Grid (PDF Pages 3-5) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h2 className="font-display-sans font-extrabold text-base tracking-wide text-[#160C10] uppercase mb-3">
                CONTINUE:
              </h2>
              <div className="grid grid-cols-3 gap-3.5">
                {tiles.map((tile) => {
                  const isCurrent = activePanel === tile.id;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => setActivePanel(tile.id)}
                      className={`bg-white rounded-2xl p-3 aventor-tile-shadow aspect-square flex flex-col items-center justify-center gap-2 text-center hover:-translate-y-0.5 transition-transform cursor-pointer border ${
                        isCurrent ? 'border-[#FF4E8D]' : 'border-transparent'
                      }`}
                    >
                      {tile.icon}
                      <span className="font-display-sans font-extrabold text-[10px] sm:text-[11px] tracking-tight text-[#160C10] leading-tight">
                        {tile.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 bg-white/80 rounded-2xl p-3.5 border border-white text-xs text-[#4A2531] flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#7A1032]">Selected Venue &amp; Caterer</p>
                <p className="truncate max-w-[230px]">
                  {activeEvent.selectedVenue || 'Pick a venue'} ·{' '}
                  {activeEvent.selectedCaterer || 'Pick catering'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePanel('catering')}
                className="px-3 py-1.5 rounded-lg bg-[#7A1032] text-white text-[11px] font-bold cursor-pointer shrink-0"
              >
                Explore
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
