import React, { useState } from 'react';
import { AppScreen } from '../types';
import { HOTLINK_IMAGES, AI_INSIGHTS, TRAINERS_DATA } from '../data/mockData';
import { 
  Flame, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  Zap, 
  CreditCard, 
  CheckCircle2, 
  BarChart3, 
  Cpu, 
  Radio, 
  Play, 
  Star,
  Activity,
  Layers,
  ChevronRight
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'ai' | 'billing' | 'access'>('ai');
  const [demoChurnCount, setDemoChurnCount] = useState(14);
  const [retentionTriggered, setRetentionTriggered] = useState(false);

  const handleTriggerRetention = () => {
    setRetentionTriggered(true);
    setTimeout(() => {
      setDemoChurnCount((prev) => Math.max(2, prev - 12));
    }, 1200);
  };

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        {/* Background glow ambiance */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-orange-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Hero pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161f33] border border-orange-500/30 text-orange-400 text-xs font-semibold shadow-inner">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping" />
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen Gym Intelligence Platform</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] font-['Space_Grotesk']">
            Train Smarter. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-amber-400 to-orange-400">
              Manage Better.
            </span>{' '}
            Transform Faster.
          </h1>

          {/* Subheading */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            FitForge combines high-throughput turnstile hardware, automated member billing, and predictive AI insights to eliminate churn and scale your gym empire.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              id="hero-start-trial-btn"
              onClick={() => onNavigate('register')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-xl shadow-orange-600/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-view-dashboard-btn"
              onClick={() => onNavigate('admin')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm text-slate-200 hover:text-white bg-[#101726]/80 hover:bg-[#151f33] border border-slate-700/80 transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-orange-400" />
              <span>Explore Admin Dashboard</span>
            </button>
          </div>

          {/* Social Proof Stats Bar */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-[#0f1523]/80 border border-slate-800/80 text-center">
              <div className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk']">500+</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Gyms Scaled</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0f1523]/80 border border-slate-800/80 text-center">
              <div className="text-2xl sm:text-3xl font-black text-orange-400 font-['Space_Grotesk']">99.4%</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Member Retention</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0f1523]/80 border border-slate-800/80 text-center">
              <div className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk']">₹350 Cr+</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Dues Processed</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0f1523]/80 border border-slate-800/80 text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-['Space_Grotesk']">4.9 / 5.0</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Operator Rating</div>
            </div>
          </div>
        </div>

        {/* Hero Interactive Dashboard Mockup Preview */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="relative rounded-3xl p-2 bg-gradient-to-b from-orange-500/30 via-slate-800/40 to-slate-900/60 shadow-2xl shadow-orange-950/40 border border-orange-500/20 group">
            <div className="overflow-hidden rounded-2xl bg-[#0b101c] border border-slate-800 relative">
              {/* Dashboard Preview Image from prompt */}
              <img 
                src={HOTLINK_IMAGES.heroDashboard} 
                alt="FitForge Intelligence Platform Dashboard" 
                className="w-full h-auto object-cover rounded-2xl opacity-90 hover:opacity-100 transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />

              {/* Floating Live Indicator Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-[#0c1220]/90 backdrop-blur-md border border-orange-500/40 rounded-2xl p-3 shadow-xl flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <div className="text-left">
                  <div className="text-[11px] font-bold text-white uppercase tracking-wider">Live Facility Status</div>
                  <div className="text-xs text-emerald-400 font-semibold">142 Athletes Checked In</div>
                </div>
                <button 
                  onClick={() => onNavigate('admin')}
                  className="ml-2 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs transition-colors"
                >
                  Live View
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Core Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <span>Built for Modern Gym Empires</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Core Infrastructure Without Compromise
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            From smart biometric check-ins to automated dunning, FitForge powers your facility operations seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Card 1: Predictive AI Engine */}
          <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-[#101726] to-[#0c111c] border border-slate-800/80 p-8 relative overflow-hidden group hover:border-orange-500/40 transition-all">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Predictive AI Churn Engine
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
                  See cancellations before they happen. FitForge cross-references visit frequency dips with app engagement patterns to pinpoint churn risk up to 21 days in advance.
                </p>
              </div>

              {/* Interactive AI Simulation Widget */}
              <div className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-200">
                      {demoChurnCount} Members Flagged for Churn Risk
                    </span>
                  </div>
                  <span className="text-xs text-rose-400 font-bold">₹1,75,000 MRR at risk</span>
                </div>

                <div className="w-full bg-slate-800/60 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-rose-500 to-amber-500 h-full transition-all duration-700" 
                    style={{ width: `${(demoChurnCount / 20) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    {retentionTriggered 
                      ? '✓ Automated retention SMS sequence active' 
                      : 'Recommended: Launch SMS workout challenge incentive'}
                  </span>
                  <button
                    onClick={handleTriggerRetention}
                    disabled={retentionTriggered}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      retentionTriggered
                        ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/30'
                    }`}
                  >
                    {retentionTriggered ? 'Campaign Active (12 Saved)' : 'Trigger AI Win-Back'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Smart Access & Hardware */}
          <div className="rounded-3xl bg-gradient-to-br from-[#101726] to-[#0c111c] border border-slate-800/80 p-8 relative overflow-hidden group hover:border-orange-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Radio className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                RFID & Biometric Turnstiles
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Connect your gym doors, speed gates, and smart locker suites with 0.1s offline token authorization.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#090d16] border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Gate #1 (Main Turnstile)</span>
                <span className="text-emerald-400 font-semibold">Active • 684 entries</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Gate #2 (Locker Suite)</span>
                <span className="text-emerald-400 font-semibold">Active • 412 entries</span>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Automated Billing & Dunning */}
          <div className="rounded-3xl bg-gradient-to-br from-[#101726] to-[#0c111c] border border-slate-800/80 p-8 relative overflow-hidden group hover:border-orange-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                Automated Smart Dunning
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Recovers up to 82% of failed subscription charges with precision retry intervals and instant SMS update links.
              </p>
            </div>
            <div className="mt-6 text-xs text-emerald-400 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Zero manual card chasing</span>
            </div>
          </div>

          {/* Bento Card 4: Elite Trainer Commissions */}
          <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-[#101726] to-[#0c111c] border border-slate-800/80 p-8 relative overflow-hidden group hover:border-orange-500/40 transition-all">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-3 max-w-md">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Trainer Rosters & Commission Splits
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Automate trainer session splits, tiered incentives, and client booking calendars without spreadsheets.
                </p>
              </div>

              <div className="w-full sm:w-72 bg-[#090d16] border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Top Coaches Today</div>
                {TRAINERS_DATA.slice(0, 2).map((trainer) => (
                  <div key={trainer.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img src={trainer.image} alt={trainer.name} className="w-7 h-7 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <span className="font-semibold text-white">{trainer.name}</span>
                    </div>
                    <span className="text-orange-400 font-bold">₹{trainer.hourlyRate.toLocaleString('en-IN')}/hr</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coaches Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-bold text-orange-400 uppercase tracking-wider">World-Class Coaching</div>
            <h2 className="text-3xl font-extrabold text-white font-['Space_Grotesk']">
              Meet the FitForge Performance Staff
            </h2>
          </div>
          <button
            onClick={() => onNavigate('trainers')}
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors"
          >
            <span>View All Coaches & Schedules</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS_DATA.map((trainer) => (
            <div
              key={trainer.id}
              onClick={() => onNavigate('trainers')}
              className="group cursor-pointer rounded-2xl bg-[#0f1523] border border-slate-800/80 overflow-hidden hover:border-orange-500/40 transition-all hover:shadow-xl hover:shadow-orange-950/20"
            >
              <div className="relative h-64 overflow-hidden bg-slate-900">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1523] via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0d121f]/90 backdrop-blur-md border border-slate-700 text-white text-[11px] font-bold">
                  ★ {trainer.rating.toFixed(1)}
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-orange-600/90 text-white text-[10px] font-bold uppercase tracking-wider">
                  {trainer.category}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                  {trainer.name}
                </h4>
                <p className="text-xs text-slate-400">{trainer.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
