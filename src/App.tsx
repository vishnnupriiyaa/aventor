import React, { useEffect, useState } from 'react';
import { AuthPages } from './components/AuthPages';
import { AvieWorkspace } from './components/AvieWorkspace';
import { AventorWordmark } from './components/AventorEmblem';
import { HomePage } from './components/HomePage';
import { LanguageDemoNoticePage, LanguageSelectorPage } from './components/LanguagePages';
import { PricingAndScamSection } from './components/PricingAndScamSection';
import { TopBar } from './components/TopBar';
import { YourNextEventSlide } from './components/YourNextEventSlide';
import {
  DEFAULT_FALLBACK_EVENTS,
  LocalEventItem,
  NEW_EVENT_DRAFT_TEMPLATE,
} from './data/aventorData';
import { EventItem, LanguageOption, PageView, PlanTier, UserProfile } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [signupInitialTier, setSignupInitialTier] = useState<PlanTier>('free');

  const [events, setEvents] = useState<EventItem[]>(DEFAULT_FALLBACK_EVENTS);
  const [activeEventId, setActiveEventId] = useState<string>(DEFAULT_FALLBACK_EVENTS[0].id);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);
  const [foundingVendorsCount, setFoundingVendorsCount] = useState<number>(18);

  useEffect(() => {
    fetch('/api/platform-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.foundingVendorsCount === 'number') {
          setFoundingVendorsCount(data.foundingVendorsCount);
        }
      })
      .catch(() => {});

    fetch('/api/events')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.events) && data.events.length > 0) {
          setEvents(data.events);
          setActiveEventId(data.events[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const handleAuthSuccess = (token: string, loggedInUser: UserProfile) => {
    setAuthToken(token);
    setUser(loggedInUser);
    setActivePage('home');

    fetch('/api/events', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.events) && data.events.length > 0) {
          setEvents(data.events);
          setActiveEventId(data.events[0].id);
        }
      })
      .catch(() => {});

    fetch('/api/platform-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.foundingVendorsCount === 'number') {
          setFoundingVendorsCount(data.foundingVendorsCount);
        }
      })
      .catch(() => {});
  };

  const handleLogout = () => {
    setAuthToken(null);
    setUser(null);
    setActivePage('home');
  };

  const handleSelectPlan = async (tier: PlanTier) => {
    if (!authToken) {
      setSignupInitialTier(tier);
      setActivePage('signup');
      return;
    }
    const res = await fetch('/api/subscription/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ planTier: tier }),
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      if (typeof data.foundingVendorsCount === 'number') {
        setFoundingVendorsCount(data.foundingVendorsCount);
      }
    }
  };

  const handleUpdateEvent = (updated: EventItem) => {
    setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  };

  const handleSaveNewEvent = async (newEvent: EventItem) => {
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ name: newEvent.name, invitation: newEvent.invitation }),
      });
      if (res.ok) {
        const data = await res.json();
        setEvents((prev) => [data.event, ...prev]);
        setActiveEventId(data.event.id);
        return;
      }
    } catch {
      // Fall back to client state update if offline
    }
    setEvents((prev) => [newEvent, ...prev]);
    setActiveEventId(newEvent.id);
  };

  const handleOpenEventInAi = (eventId: string) => {
    setPendingAiPrompt(null);
    setActiveEventId(eventId);
    setActivePage('ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewEventInAi = () => {
    setPendingAiPrompt(null);
    const freshDraft = structuredClone(NEW_EVENT_DRAFT_TEMPLATE);
    setEvents((prev) => {
      const withoutOldDraft = prev.filter((e) => e.id !== 'evt-new-draft');
      return [...withoutOldDraft, freshDraft];
    });
    setActiveEventId('evt-new-draft');
    setActivePage('ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanFromNextEvent = (preset: LocalEventItem) => {
    const presetDraft: EventItem = {
      ...structuredClone(NEW_EVENT_DRAFT_TEMPLATE),
      name: `${preset.title} (AI Draft)`,
      invitation: {
        ...NEW_EVENT_DRAFT_TEMPLATE.invitation,
        eventType: preset.category,
        title: preset.title,
        subtitle: 'INSPIRED BY YOUR NEXT EVENT',
        hostLine: 'DESIGNED WITH AVIE AI',
        dateLabel: preset.date.toUpperCase(),
        venueLine: preset.place,
        themeTone: preset.themeTone,
      },
    };
    setEvents((prev) => {
      const withoutOldDraft = prev.filter((e) => e.id !== 'evt-new-draft');
      return [...withoutOldDraft, presetDraft];
    });
    setActiveEventId('evt-new-draft');
    setPendingAiPrompt(preset.aiPrompt);
    setActivePage('ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOtherLanguage = (lang: LanguageOption) => {
    setSelectedLanguage(lang);
    setActivePage('lang-demo-notice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAD1DA] text-[#160C10]">
      <TopBar
        activePage={activePage}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            events={events}
            user={user}
            foundingVendorsCount={foundingVendorsCount}
            onOpenEventInAi={handleOpenEventInAi}
            onStartNewEventInAi={handleStartNewEventInAi}
            onNavigate={handleNavigate}
            onSelectOtherLanguage={handleSelectOtherLanguage}
            onSelectPlan={handleSelectPlan}
            onNavigateToSignupWithTier={(tier) => {
              setSignupInitialTier(tier);
              handleNavigate('signup');
            }}
          />
        )}

        {activePage === 'ai' && (
          <AvieWorkspace
            key={`ai-${activeEventId}`}
            events={events}
            activeEventId={activeEventId}
            onSelectEvent={setActiveEventId}
            onUpdateEvent={handleUpdateEvent}
            onSaveNewEvent={handleSaveNewEvent}
            onStartNewEvent={handleStartNewEventInAi}
            onPlanFromNextEvent={handlePlanFromNextEvent}
            pendingAiPrompt={pendingAiPrompt}
            onClearPendingPrompt={() => setPendingAiPrompt(null)}
            user={user}
            initialPanel="avie"
          />
        )}

        {activePage === 'explore' && (
          <AvieWorkspace
            key={`explore-${activeEventId}`}
            events={events}
            activeEventId={activeEventId}
            onSelectEvent={setActiveEventId}
            onUpdateEvent={handleUpdateEvent}
            onSaveNewEvent={handleSaveNewEvent}
            onStartNewEvent={handleStartNewEventInAi}
            onPlanFromNextEvent={handlePlanFromNextEvent}
            user={user}
            initialPanel="catering"
          />
        )}

        {activePage === 'next-event' && (
          <YourNextEventSlide
            onBack={() => handleNavigate('home')}
            onPlanWithAvie={handlePlanFromNextEvent}
            onStartNewWithAvie={handleStartNewEventInAi}
          />
        )}

        {activePage === 'pricing' && (
          <PricingAndScamSection
            user={user}
            foundingVendorsCount={foundingVendorsCount}
            onSelectPlan={handleSelectPlan}
            onNavigateToSignupWithTier={(tier) => {
              setSignupInitialTier(tier);
              handleNavigate('signup');
            }}
          />
        )}

        {activePage === 'languages' && (
          <LanguageSelectorPage
            onSelectEnglish={() => handleNavigate('home')}
            onSelectOtherLanguage={handleSelectOtherLanguage}
          />
        )}

        {activePage === 'lang-demo-notice' && (
          <LanguageDemoNoticePage
            selectedLanguage={selectedLanguage}
            onBackToHome={() => handleNavigate('home')}
            onBackToLanguages={() => handleNavigate('languages')}
          />
        )}

        {(activePage === 'login' || activePage === 'signup') && (
          <AuthPages
            mode={activePage}
            initialTier={signupInitialTier}
            onSwitchMode={(nextMode) => handleNavigate(nextMode)}
            onAuthSuccess={handleAuthSuccess}
          />
        )}
      </main>

      <footer className="bg-[#FFC4D2] border-t border-[#F49BB4]/50 py-8 px-4 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <AventorWordmark onClick={() => handleNavigate('home')} size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-[#5C122B]">
            <button type="button" onClick={() => handleNavigate('home')} className="hover:underline cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => handleNavigate('ai')} className="hover:underline cursor-pointer">
              Avie AI
            </button>
            <button type="button" onClick={() => handleNavigate('explore')} className="hover:underline cursor-pointer">
              Austin Vendors
            </button>
            <button type="button" onClick={() => handleNavigate('pricing')} className="hover:underline cursor-pointer">
              B2B &amp; B2C Pricing
            </button>
            <button type="button" onClick={() => handleNavigate('languages')} className="hover:underline cursor-pointer">
              Languages
            </button>
            <button type="button" onClick={() => handleNavigate('login')} className="hover:underline cursor-pointer">
              Log In
            </button>
            <button type="button" onClick={() => handleNavigate('signup')} className="hover:underline cursor-pointer">
              Sign Up
            </button>
          </div>
          <p className="text-xs font-medium text-[#5C122B]">
            © {new Date().getFullYear()} Aventor · Austin Event Platform
          </p>
        </div>
      </footer>
    </div>
  );
}
