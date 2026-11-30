import React from 'react';
import { LogOut, User as UserIcon } from 'lucide-react';
import { PageView, UserProfile } from '../types';
import { AventorWordmark } from './AventorEmblem';

interface TopBarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  onNavigate,
  user,
  onLogout,
}) => {
  const navItems: Array<{ id: PageView; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'ai', label: 'Avie AI' },
    { id: 'explore', label: 'Explore' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'languages', label: 'Languages' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFC4D2]/95 backdrop-blur-sm border-b border-[#F49BB4]/50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <AventorWordmark onClick={() => onNavigate('home')} />

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#5C122B]">
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (item.id === 'languages' && activePage === 'lang-demo-notice');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#7A1032] text-[#7A1032]'
                    : 'border-transparent hover:border-[#7A1032]/50 hover:text-[#7A1032]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action or PDF user greeting */}
        <div className="flex items-center gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="flex items-center gap-2.5 text-left group cursor-pointer whitespace-nowrap shrink-0"
                title="View account & membership tier"
              >
                <span className="w-9 h-9 rounded-full bg-white border-2 border-[#FF5C93] flex items-center justify-center text-[#FF5C93] shadow-sm">
                  <UserIcon className="w-5 h-5 fill-[#FF5C93]/20" />
                </span>
                <span className="hidden sm:inline text-sm font-semibold text-white drop-shadow-[0_1px_1px_rgba(122,16,50,0.35)] group-hover:underline">
                  Welcome Back, {user.name.split(' ')[0]}!
                </span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="p-2 rounded-lg text-[#7A1032] hover:bg-white/60 transition-colors cursor-pointer"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="px-4 py-2 rounded-xl bg-white text-[#7A1032] text-sm font-bold shadow-sm hover:bg-[#FFF5F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer border border-[#F49BB4]"
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile nav row */}
      <div className="md:hidden flex items-center justify-around px-3 py-2 border-t border-[#F49BB4]/40 bg-[#FFC4D2]">
        {navItems.map((item) => {
          const isActive =
            activePage === item.id ||
            (item.id === 'languages' && activePage === 'lang-demo-notice');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs font-semibold px-2 py-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'bg-white text-[#7A1032]' : 'text-[#5C122B]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
