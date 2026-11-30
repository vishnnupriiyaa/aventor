import React, { useState } from 'react';
import { Check, CheckSquare, ShieldCheck, Square } from 'lucide-react';
import { PlanTier, UserProfile } from '../types';

interface PricingAndScamSectionProps {
  user: UserProfile | null;
  foundingVendorsCount: number;
  onSelectPlan: (tier: PlanTier) => Promise<void> | void;
  onNavigateToSignupWithTier: (tier: PlanTier) => void;
}

export const PricingAndScamSection: React.FC<PricingAndScamSectionProps> = ({
  user,
  foundingVendorsCount,
  onSelectPlan,
  onNavigateToSignupWithTier,
}) => {
  const [scamBusinessName, setScamBusinessName] = useState('');
  const [scamCategory, setScamCategory] = useState('Catering');
  const [scamCity, setScamCity] = useState('Austin, TX');
  const [scamChecked, setScamChecked] = useState(false);
  const [scamLoading, setScamLoading] = useState(false);
  const [scamResult, setScamResult] = useState<{ passed: boolean; message: string; checks?: string[] } | null>(null);
  const [updatingTier, setUpdatingTier] = useState<PlanTier | null>(null);
  const [planNotice, setPlanNotice] = useState<string | null>(null);

  const handlePlanClick = async (tier: PlanTier) => {
    setPlanNotice(null);
    if (!user) {
      onNavigateToSignupWithTier(tier);
      return;
    }
    setUpdatingTier(tier);
    try {
      await onSelectPlan(tier);
      setPlanNotice(`Membership updated to ${formatTierLabel(tier)}.`);
    } finally {
      setUpdatingTier(null);
    }
  };

  const handleRunScamCheck = async () => {
    if (!scamBusinessName.trim()) {
      setScamChecked(false);
      setScamResult({
        passed: false,
        message: 'Enter a business name above before checking the Aventor Scam Protocol box.',
      });
      return;
    }

    setScamChecked(true);
    setScamLoading(true);
    setScamResult(null);

    try {
      const res = await fetch('/api/vendors/scam-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: scamBusinessName,
          category: scamCategory,
          city: scamCity,
        }),
      });
      const data = await res.json();
      setScamResult({
        passed: Boolean(data.passed),
        message: data.message || 'Scam Protocol check completed.',
        checks: data.checks,
      });
    } catch {
      setScamResult({
        passed: false,
        message: 'Unable to reach the Aventor Scam Checker right now.',
      });
    } finally {
      setScamLoading(false);
    }
  };

  const progressPct = Math.min(100, Math.round((foundingVendorsCount / 25) * 100));

  return (
    <section className="py-12 px-4 sm:px-8 max-w-[1200px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#7A1032]">
          Simple B2C & B2B Membership Plans
        </p>
        <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-[#160C10] text-balance">
          Built for Party Hosts & Trusted Local Vendors
        </h2>
        <p className="text-sm sm:text-base text-[#4A2531]">
          Plan celebrations for free, unlock full AI design with Consumer Premium, or list your
          local business with our Year 1 Starter Promotion.
        </p>
      </div>

      {planNotice && (
        <div className="mb-6 max-w-xl mx-auto bg-white rounded-xl px-4 py-3 border border-[#F4729E] text-sm font-semibold text-[#7A1032] text-center shadow-sm">
          {planNotice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-12">
        {/* B2C Free Tier */}
        <div className="bg-white rounded-3xl p-7 aventor-card-shadow flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B0184D]">
                B2C Basic Access
              </p>
              <h3 className="font-serif-display font-bold text-2xl text-[#160C10]">
                Free Event Planner
              </h3>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono-tabular text-4xl font-bold text-[#160C10]">$0.00</span>
              <span className="text-sm text-[#5C3A45]">/ month</span>
            </div>
            <p className="text-sm text-[#4A2531] leading-relaxed">
              Consumers access core planning workflows for free—organize active events, invite
              contacts, check availability, and browse verified local vendors.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#2D141C]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>Manage up to 3 active events &amp; date calendars</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>Browse verified Austin caterers, venues &amp; gift ideas</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>One-click contact guest invites &amp; RSVP list</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={updatingTier === 'free' || user?.planTier === 'free'}
            onClick={() => handlePlanClick('free')}
            className={`mt-7 w-full py-3 px-5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              user?.planTier === 'free'
                ? 'bg-[#FAD1DA] text-[#7A1032] cursor-default'
                : 'bg-[#FFF0F4] text-[#7A1032] border border-[#F49BB4] hover:bg-[#FAD1DA]'
            }`}
          >
            {user?.planTier === 'free' ? 'Current Plan' : 'Start Free'}
          </button>
        </div>

        {/* B2C Premium Membership ($10/mo) */}
        <div className="bg-white rounded-3xl p-7 aventor-card-shadow border-2 border-[#FF4E8D] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF4E8D]">
                B2C Premium Membership
              </p>
              <h3 className="font-serif-display font-bold text-2xl text-[#160C10]">
                Premium Planning Tier
              </h3>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono-tabular text-4xl font-bold text-[#7A1032]">$10.00</span>
              <span className="text-sm text-[#5C3A45]">/ month</span>
            </div>
            <p className="text-sm text-[#4A2531] leading-relaxed">
              Upgrade to unlock unlimited AI invitation templates with Avie, automated decor &amp;
              gift curation, and priority tasting reservations.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#2D141C]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>Unlimited Avie AI custom invitation &amp; theme generation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>Smart venue, catering &amp; gift matching per event budget</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FF4E8D] shrink-0 mt-0.5" />
                <span>Unlimited active events &amp; priority Book Testing slots</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={updatingTier === 'consumer-premium' || user?.planTier === 'consumer-premium'}
            onClick={() => handlePlanClick('consumer-premium')}
            className={`mt-7 w-full py-3 px-5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              user?.planTier === 'consumer-premium'
                ? 'bg-[#FAD1DA] text-[#7A1032] cursor-default'
                : 'bg-[#FF4E8D] text-white hover:bg-[#E03572] shadow-sm'
            }`}
          >
            {user?.planTier === 'consumer-premium'
              ? 'Current Plan'
              : updatingTier === 'consumer-premium'
                ? 'Upgrading...'
                : 'Upgrade to Premium ($10/mo)'}
          </button>
        </div>

        {/* B2B Monthly Subscription ($25/mo Year 1 Promo, reg $30/mo) */}
        <div className="bg-[#7A1032] text-white rounded-3xl p-7 aventor-card-shadow flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFC4D2]">
                B2B Monthly Subscription · Year 1 Promo
              </p>
              <h3 className="font-serif-display font-bold text-2xl text-white">
                Vendor Business Listing
              </h3>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-4xl font-bold text-white">$25.00</span>
              <span className="text-sm text-pink-100">/ month</span>
              <span className="font-mono-tabular text-sm line-through text-pink-200/75">
                $30.00/mo
              </span>
            </div>
            <p className="text-sm text-pink-100 leading-relaxed">
              Regularly $30.00/month flat recurring fee to list services and advertise on Aventor.
              Lock in our Year 1 starter promotion of $25.00 monthly until the end of the year!
            </p>

            {/* Year 1 Goal Tracker */}
            <div className="bg-white/10 rounded-xl p-3.5 space-y-2 border border-white/15">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>Year 1 Founding Vendor Goal</span>
                <span className="font-mono-tabular text-[#FFC4D2]">
                  {foundingVendorsCount} / 25+ vendors
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-[#FF6FA3] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <ul className="space-y-2 pt-1 text-sm text-pink-50">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FFC4D2] shrink-0 mt-0.5" />
                <span>Featured in Austin Catering, Venues, Decor &amp; Gifts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FFC4D2] shrink-0 mt-0.5" />
                <span>Direct &ldquo;Book Testing!&rdquo; &amp; quote lead capture</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#FFC4D2] shrink-0 mt-0.5" />
                <span>Verified Aventor Scam Protocol trust badge</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={updatingTier === 'vendor-promo' || user?.planTier === 'vendor-promo'}
            onClick={() => handlePlanClick('vendor-promo')}
            className={`mt-7 w-full py-3 px-5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              user?.planTier === 'vendor-promo'
                ? 'bg-white/25 text-white cursor-default'
                : 'bg-white text-[#7A1032] hover:bg-[#FFF0F4]'
            }`}
          >
            {user?.planTier === 'vendor-promo'
              ? 'Active Vendor Promo'
              : updatingTier === 'vendor-promo'
                ? 'Activating...'
                : 'Claim $25/mo Starter Promo'}
          </button>
        </div>
      </div>

      {/* Aventor Scam Protocol Interactive Card (PDF Pages 6 & 26) */}
      <div className="bg-white rounded-3xl p-7 sm:p-9 aventor-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest uppercase text-[#7A1032]">
            <ShieldCheck className="w-4 h-4 text-[#FF4E8D]" />
            <span>Aventor Scam Protocol</span>
          </div>
          <h3 className="font-display-sans font-extrabold text-2xl text-[#160C10]">
            AVENTOR SCAM PROTOCOL
          </h3>
          <p className="font-serif-display text-lg text-[#2D141C] leading-relaxed">
            Aventor doesn&rsquo;t allow the usage of scams to ensure a seamless, stress-free user
            experience. By checking this box, a Scam Checker will be run on your business. If your
            business passes the checker, you are free to add your business to Aventor.
          </p>
          <p className="text-sm font-bold text-[#7A1032]">
            {scamLoading
              ? 'Scam checker is being run...'
              : scamResult?.passed
                ? 'Passed: Business cleared to list on Aventor.'
                : 'Scam checker is being run.'}
          </p>
        </div>

        <div className="lg:col-span-6 bg-[#FFF5F7] rounded-2xl p-5 sm:p-6 border border-[#F49BB4]/60 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#5C122B] mb-1">
                Business Name
              </label>
              <input
                type="text"
                value={scamBusinessName}
                onChange={(e) => setScamBusinessName(e.target.value)}
                placeholder="e.g., Austin Blossom Events"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F49BB4] text-sm text-[#160C10] focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#5C122B] mb-1">
                Service Category
              </label>
              <select
                value={scamCategory}
                onChange={(e) => setScamCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F49BB4] text-sm text-[#160C10] focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
              >
                <option value="Catering">Catering</option>
                <option value="Venues">Venues</option>
                <option value="Decor">Decor</option>
                <option value="Gifts">Gifts</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <label className="block text-xs font-bold text-[#5C122B] mb-1">City</label>
              <input
                type="text"
                value={scamCity}
                onChange={(e) => setScamCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F49BB4] text-sm text-[#160C10] focus:outline-none focus:ring-2 focus:ring-[#FF4E8D]"
              />
            </div>

            <button
              type="button"
              onClick={handleRunScamCheck}
              className="sm:mt-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border-2 border-[#160C10] text-sm font-bold text-[#160C10] hover:bg-[#FAD1DA]/40 transition-colors cursor-pointer shrink-0"
            >
              {scamChecked ? (
                <CheckSquare className="w-6 h-6 text-[#160C10]" />
              ) : (
                <Square className="w-6 h-6 text-[#160C10]" />
              )}
              <span>Run Scam Checker</span>
            </button>
          </div>

          {scamResult && (
            <div
              className={`rounded-xl p-3.5 text-xs sm:text-sm font-semibold ${
                scamResult.passed
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-rose-50 text-rose-900 border border-rose-200'
              }`}
            >
              <p>{scamResult.message}</p>
              {scamResult.checks && (
                <ul className="mt-1.5 space-y-1 text-xs font-medium opacity-90">
                  {scamResult.checks.map((chk) => (
                    <li key={chk}>• {chk}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

function formatTierLabel(tier: PlanTier): string {
  switch (tier) {
    case 'consumer-premium':
      return 'Consumer Premium ($10.00/mo)';
    case 'vendor-promo':
      return 'Vendor Starter Promo ($25.00/mo)';
    case 'vendor-regular':
      return 'Vendor Regular ($30.00/mo)';
    default:
      return 'Basic Free ($0.00/mo)';
  }
}
