import React, { useState } from 'react';
import { AppScreen } from '../types';
import { PRICING_PLANS, FAQS_DATA } from '../data/mockData';
import { 
  Check, 
  X, 
  Sparkles, 
  Flame, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface MembershipsViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const MembershipsView: React.FC<MembershipsViewProps> = ({ onNavigate }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5" />
          <span>Transparent Facility Pricing</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
          Choose Your Arsenal
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          From single boutique barbell clubs to multi-facility gym empires, choose the intelligence tier engineered for your growth.
        </p>

        {/* Monthly / Annual Billing Toggle */}
        <div className="pt-4 flex items-center justify-center gap-4">
          <div className="bg-[#101726] p-1.5 rounded-2xl border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                billingCycle === 'annual'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-black uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isPopular = plan.popular;
          const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                isPopular
                  ? 'bg-gradient-to-b from-[#162035] via-[#101728] to-[#0c1220] border-2 border-orange-500 shadow-2xl shadow-orange-950/50 scale-100 lg:-translate-y-2'
                  : 'bg-[#0f1524] border border-slate-800/90 hover:border-slate-700'
              }`}
            >
              {/* Most Popular Badge Ribbon */}
              {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 text-white text-[11px] font-extrabold uppercase tracking-widest shadow-lg shadow-orange-600/50 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>{plan.badge || 'MOST POPULAR'}</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-white font-['Space_Grotesk']">{plan.name}</h3>
                  <p className="text-slate-400 text-xs mt-1.5 min-h-[36px]">{plan.tagline}</p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white font-['Space_Grotesk']">
                    ₹{price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-slate-400 text-xs font-semibold">/ month</span>
                  {billingCycle === 'annual' && (
                    <span className="text-[11px] text-emerald-400 font-bold ml-1">billed annually</span>
                  )}
                </div>

                {/* Action button */}
                <button
                  id={`pricing-btn-${plan.id}`}
                  onClick={() => onNavigate('register')}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                    isPopular
                      ? 'bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white shadow-xl shadow-orange-600/30 hover:scale-[1.02] active:scale-95'
                      : 'bg-[#1a2337] hover:bg-[#222e48] text-white border border-slate-700/60'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {/* Features list */}
                <div className="pt-6 border-t border-slate-800/80 space-y-3">
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">What's included:</div>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.limitations && (
                    <div className="pt-4 space-y-2">
                      {plan.limitations.map((lim, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-slate-500">
                          <X className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{lim}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enterprise Migrations Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#121a2d] to-[#0d1424] border border-slate-800 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Zero-Downtime Data Migration Guarantee</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk']">
            Switching from Mindbody, PushPress, or Zen Planner?
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm">
            Our engineering team securely migrates all member contracts, payment billing tokens, and workout history within 48 hours.
          </p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="px-6 py-3.5 rounded-xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 shrink-0 transition-all"
        >
          Request Migration Concierge
        </button>
      </div>

      {/* FAQs Section */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl font-bold text-white font-['Space_Grotesk']">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3 pt-6">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0f1524] border border-slate-800/80 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-bold text-white hover:text-orange-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-orange-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
