import React, { useState } from 'react';
import { CheckSquare, ShieldCheck, Square } from 'lucide-react';
import { PlanTier, UserProfile, UserRole } from '../types';
import { AventorScallopedLogo } from './AventorEmblem';

interface AuthPagesProps {
  mode: 'login' | 'signup';
  initialTier?: PlanTier;
  onSwitchMode: (mode: 'login' | 'signup') => void;
  onAuthSuccess: (token: string, user: UserProfile) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  mode,
  initialTier = 'free',
  onSwitchMode,
  onAuthSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(
    initialTier === 'vendor-promo' || initialTier === 'vendor-regular' ? 'vendor' : 'consumer'
  );
  const [planTier, setPlanTier] = useState<PlanTier>(initialTier);
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('Catering');
  const [city, setCity] = useState('Austin, TX');
  const [scamAccepted, setScamAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    setPlanTier(nextRole === 'vendor' ? 'vendor-promo' : 'free');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/signup';
      const payload =
        mode === 'login'
          ? { email, password }
          : {
              name,
              email,
              password,
              role,
              planTier,
              businessName: role === 'vendor' ? businessName : undefined,
              businessCategory: role === 'vendor' ? businessCategory : undefined,
              city: role === 'vendor' ? city : undefined,
              scamProtocolAccepted: role === 'vendor' ? scamAccepted : undefined,
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed. Please check your details.');
        return;
      }
      onAuthSuccess(data.token, data.user);
    } catch {
      setError('Network error while connecting to Aventor server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async (accountType: UserRole) => {
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountType }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to start demo session.');
        return;
      }
      onAuthSuccess(data.token, data.user);
    } catch {
      setError('Unable to reach server for demo sign-in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="aventor-confetti-bg min-h-[calc(100vh-72px)] py-10 px-4 sm:px-8 flex items-center justify-center">
      <div className="max-w-[1040px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center text-center space-y-5">
          <AventorScallopedLogo size={230} />
          <div className="space-y-2 max-w-sm">
            <h1 className="font-serif-display font-bold text-3xl text-[#160C10]">
              {mode === 'login' ? 'Welcome Back to Aventor' : 'Join the Aventor Community'}
            </h1>
            <p className="text-sm text-[#4A2531] leading-relaxed">
              {mode === 'login'
                ? 'Sign in to continue planning birthdays, grad parties, and weddings with Avie.'
                : 'Plan celebrations for free or lock in our $25.00/mo Year 1 Vendor Starter Promotion.'}
            </p>
          </div>

          <div className="w-full max-w-sm bg-white/85 rounded-2xl p-4 space-y-2.5 border border-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A1032]">
              Quick Competition Demo Access
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleDemoLogin('consumer')}
                className="px-3 py-2.5 rounded-xl bg-white border border-[#F49BB4] text-xs font-bold text-[#7A1032] hover:bg-[#FFF0F4] transition-colors cursor-pointer"
              >
                Demo Planner
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleDemoLogin('vendor')}
                className="px-3 py-2.5 rounded-xl bg-[#7A1032] text-xs font-bold text-white hover:bg-[#5E0B26] transition-colors cursor-pointer"
              >
                Demo Vendor
              </button>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 aventor-card-shadow">
          <div className="flex items-center justify-between border-b border-[#FAD1DA] pb-4 mb-6">
            <h2 className="font-display-sans font-extrabold text-2xl text-[#160C10]">
              {mode === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}
            </h2>
            <div className="flex items-center gap-1 p-1 bg-[#FFF0F4] rounded-xl">
              <button
                type="button"
                onClick={() => onSwitchMode('login')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-white text-[#7A1032] shadow-sm' : 'text-[#5C122B]'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('signup')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'signup' ? 'bg-white text-[#7A1032] shadow-sm' : 'text-[#5C122B]'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-900">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-[#5C122B] mb-1.5">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleRoleChange('consumer')}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        role === 'consumer'
                          ? 'bg-[#FFF0F4] border-[#FF4E8D] text-[#7A1032]'
                          : 'bg-white border-[#E5CAD3] text-[#4A2531]'
                      }`}
                    >
                      <p className="text-sm font-bold">Event Planner (B2C)</p>
                      <p className="text-xs opacity-80">Free or $10/mo Premium</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleChange('vendor')}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        role === 'vendor'
                          ? 'bg-[#FFF0F4] border-[#FF4E8D] text-[#7A1032]'
                          : 'bg-white border-[#E5CAD3] text-[#4A2531]'
                      }`}
                    >
                      <p className="text-sm font-bold">Local Vendor (B2B)</p>
                      <p className="text-xs opacity-80">$25/mo Year 1 Promo</p>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5C122B] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Sacha Martinez"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-[#5C122B] mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5C122B] mb-1">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
              />
            </div>

            {mode === 'signup' && role === 'consumer' && (
              <div>
                <label className="block text-xs font-bold text-[#5C122B] mb-1.5">
                  Consumer Membership Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPlanTier('free')}
                    className={`p-3 rounded-xl border text-left cursor-pointer ${
                      planTier === 'free'
                        ? 'border-[#FF4E8D] bg-[#FFF0F4]'
                        : 'border-[#E5CAD3] bg-white'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#160C10]">Basic · $0.00/mo</p>
                    <p className="text-xs text-[#5C3A45]">Core event tools &amp; browsing</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlanTier('consumer-premium')}
                    className={`p-3 rounded-xl border text-left cursor-pointer ${
                      planTier === 'consumer-premium'
                        ? 'border-[#FF4E8D] bg-[#FFF0F4]'
                        : 'border-[#E5CAD3] bg-white'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#7A1032]">Premium · $10.00/mo</p>
                    <p className="text-xs text-[#5C3A45]">Unlimited Avie AI &amp; curation</p>
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && role === 'vendor' && (
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#5C122B] mb-1">
                      Business Name
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Fig and Brie Austin"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5C122B] mb-1">Category</label>
                    <select
                      value={businessCategory}
                      onChange={(e) => setBusinessCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
                    >
                      <option value="Catering">Catering</option>
                      <option value="Venues">Venues</option>
                      <option value="Decor">Decor</option>
                      <option value="Gifts">Gifts</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5C122B] mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5CAD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
                  />
                </div>

                <div className="rounded-xl bg-[#FFF5F7] border border-[#F49BB4] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#7A1032]">
                    <span>B2B Year 1 Starter Promotion</span>
                    <span className="font-mono-tabular">$25.00/mo (Reg. $30.00/mo)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setScamAccepted((prev) => !prev)}
                    className="w-full flex items-start gap-2.5 text-left text-xs text-[#2D141C] cursor-pointer"
                  >
                    {scamAccepted ? (
                      <CheckSquare className="w-5 h-5 text-[#7A1032] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-[#7A1032] shrink-0 mt-0.5" />
                    )}
                    <span>
                      <strong className="inline-flex items-center gap-1 text-[#7A1032]">
                        <ShieldCheck className="w-3.5 h-3.5" /> Aventor Scam Protocol:
                      </strong>{' '}
                      By checking this box, a Scam Checker will be run on my business before
                      listing on Aventor.
                    </span>
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#FF4E8D] text-white text-sm font-bold shadow-sm hover:bg-[#E03572] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Sign In to Aventor'
                  : 'Create Aventor Account'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
