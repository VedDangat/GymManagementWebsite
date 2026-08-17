import React, { useState } from 'react';
import { AppScreen } from '../types';
import { HOTLINK_IMAGES, PRICING_PLANS } from '../data/mockData';
import { 
  Flame, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  Building2, 
  Lock, 
  User, 
  Mail, 
  CheckCircle2 
} from 'lucide-react';

interface RegisterViewProps {
  onNavigate: (screen: AppScreen) => void;
  onRegisterSuccess?: () => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({ onNavigate, onRegisterSuccess }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('premium');
  const [accountData, setAccountData] = useState({
    firstName: 'Alex',
    lastName: 'Mercer',
    email: 'alex.mercer@fitforge.io',
    password: 'password123!',
    facilityName: 'Iron Vanguard Fitness',
    phone: '+1 (415) 880-9921',
    address: '548 Market St, San Francisco, CA'
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '4242 •••• •••• 4242',
    expiry: '08/28',
    cvc: '884',
    cardName: 'Alex Mercer'
  });

  const [isFinishing, setIsFinishing] = useState(false);

  const selectedPlan = PRICING_PLANS.find(p => p.id === selectedPlanId) || PRICING_PLANS[1];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((step + 1) as any);
    } else {
      setIsFinishing(true);
      setTimeout(() => {
        setIsFinishing(false);
        if (onRegisterSuccess) {
          onRegisterSuccess();
        }
        onNavigate('admin');
      }, 800);
    }
  };

  return (
    <div className="min-h-[85vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="rounded-3xl bg-[#0e1422] border border-slate-800 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Photo Banner & Value Props (as in screenshot) */}
        <div className="lg:col-span-5 relative bg-[#090d16] p-8 sm:p-12 flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800">
          {/* Athlete background image */}
          <div className="absolute inset-0 z-0">
            <img
              src={HOTLINK_IMAGES.registrationAthlete}
              alt="FitForge Athlete Training"
              className="w-full h-full object-cover opacity-35 filter grayscale contrast-125"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/80 to-transparent" />
          </div>

          {/* Brand & Tagline */}
          <div className="relative z-10 space-y-3">
            <div 
              onClick={() => onNavigate('home')} 
              className="inline-flex items-center gap-2 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/30">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-wider uppercase font-['Space_Grotesk']">
                Fit<span className="text-orange-500">Forge</span>
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] pt-4 leading-tight">
              Forge Your Legacy. Scale With Precision.
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Unlock the all-in-one gym operations OS with predictive member retention, RFID gate automation, and live facility metrics.
            </p>
          </div>

          {/* Current selected Plan Preview Box */}
          <div className="relative z-10 mt-8 p-5 rounded-2xl bg-[#0d1322]/90 border border-orange-500/30 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">
                Selected Plan: {selectedPlan.name}
              </span>
              <span className="text-sm font-extrabold text-white font-['Space_Grotesk']">
                ₹{selectedPlan.monthlyPrice.toLocaleString('en-IN')}<span className="text-[10px] text-slate-400 font-normal">/mo</span>
              </span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>14-Day Full Access Free Trial</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero setup fees & no lock-in contract</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Multi-Step Registration Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-8 flex flex-col justify-between">
          {/* Step Progress Indicator */}
          <div>
            <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span className={step >= 1 ? 'text-orange-400' : ''}>1. Facility & Account</span>
              <span className={step >= 2 ? 'text-orange-400' : ''}>2. Plan Selection</span>
              <span className={step >= 3 ? 'text-orange-400' : ''}>3. Payment & Launch</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-600 to-amber-500 h-full transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Account & Facility Info */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5 text-xs">
              <div className="space-y-1">
                <h4 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Account Details
                </h4>
                <p className="text-slate-400 text-xs">
                  Set up your primary administrator login credentials.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                    First Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={accountData.firstName}
                    onChange={(e) => setAccountData({ ...accountData, firstName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                    Last Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={accountData.lastName}
                    onChange={(e) => setAccountData({ ...accountData, lastName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                  Gym / Facility Name *
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    required
                    type="text"
                    value={accountData.facilityName}
                    onChange={(e) => setAccountData({ ...accountData, facilityName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={accountData.email}
                    onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                    Password *
                  </label>
                  <input
                    required
                    type="password"
                    value={accountData.password}
                    onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <span>Continue to Plan Selection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Step 2: Plan Selection */}
          {step === 2 && (
            <div className="space-y-5 text-xs">
              <div className="space-y-1">
                <h4 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Select Your Tier
                </h4>
                <p className="text-slate-400 text-xs">
                  All tiers include a 14-day free trial. Change or cancel anytime.
                </p>
              </div>

              <div className="space-y-3">
                {PRICING_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      selectedPlanId === plan.id
                        ? 'bg-[#151f33] border-orange-500 shadow-md shadow-orange-950/40'
                        : 'bg-[#090d16] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedPlanId === plan.id ? 'border-orange-500 bg-orange-500' : 'border-slate-600'
                      }`}>
                        {selectedPlanId === plan.id && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <span>{plan.name}</span>
                          {plan.popular && (
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-orange-500/20 text-orange-400">
                              Popular
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{plan.tagline}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-black text-white font-['Space_Grotesk']">
                        ₹{plan.monthlyPrice.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[10px] text-slate-500">/month</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment & Launch */}
          {step === 3 && (
            <form onSubmit={handleNext} className="space-y-5 text-xs">
              <div className="space-y-1">
                <h4 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Payment & Activation
                </h4>
                <p className="text-slate-400 text-xs">
                  Your card will not be charged during the 14-day evaluation window.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Subscription Tier:</span>
                  <span className="text-white font-bold">{selectedPlan.name} Plan (₹{selectedPlan.monthlyPrice.toLocaleString('en-IN')}/mo)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Total Due Today:</span>
                  <span className="text-emerald-400 font-bold">₹0.00 (14-Day Trial)</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                    Card Number
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      required
                      type="text"
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      Expiry (MM/YY)
                    </label>
                    <input
                      required
                      type="text"
                      value={paymentData.expiry}
                      onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      CVC / Security Code
                    </label>
                    <input
                      required
                      type="text"
                      value={paymentData.cvc}
                      onChange={(e) => setPaymentData({ ...paymentData, cvc: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isFinishing}
                  className="flex-1 py-4 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
                >
                  {isFinishing ? (
                    <span>Provisioning Facility Instance...</span>
                  ) : (
                    <>
                      <span>Activate 14-Day Trial & Enter Portal</span>
                      <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Bottom Login Link */}
          <div className="text-center text-xs text-slate-400 pt-4 border-t border-slate-800/60">
            Already have an active account?{' '}
            <button
              onClick={() => onNavigate('login')}
              className="text-orange-400 hover:text-orange-300 font-bold underline ml-1"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
