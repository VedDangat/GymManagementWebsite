import React, { useState } from 'react';
import { AppScreen } from '../types';
import { 
  Sparkles, 
  Cpu, 
  CreditCard, 
  Radio, 
  Users, 
  ShieldCheck, 
  BarChart3, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight, 
  Activity, 
  Zap, 
  Lock, 
  Layers 
} from 'lucide-react';

interface FeaturesViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const FeaturesView: React.FC<FeaturesViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'ai' | 'ops' | 'hardware' | 'mobile'>('all');
  const [activeInteractiveSim, setActiveInteractiveSim] = useState<'churn' | 'gate' | 'revenue'>('churn');

  const featureItems = [
    {
      id: 'f1',
      category: 'ai',
      icon: Cpu,
      title: 'Predictive Member Retention',
      description: 'Machine learning algorithms detect declining member activity weeks before they submit a cancellation request, triggering targeted automated win-back workflows.',
      badge: 'Proprietary AI'
    },
    {
      id: 'f2',
      category: 'ops',
      icon: CreditCard,
      title: 'Smart Automated Dunning',
      description: 'Intelligent payment re-try schedules reduce delinquent membership accounts by 82% without manual staff confrontation or uncomfortable calls.',
      badge: 'Financial Engine'
    },
    {
      id: 'f3',
      category: 'hardware',
      icon: Radio,
      title: 'RFID & Biometric Gate Control',
      description: 'Sub-second offline verification for speed gates, turnstiles, and electronic locker banks. Seamlessly syncs 24/7 access permissions across multiple clubs.',
      badge: 'Hardware Ready'
    },
    {
      id: 'f4',
      category: 'ops',
      icon: Users,
      title: 'Coach & PT Commission Automation',
      description: 'Define multi-tiered commission brackets for personal trainers, class instructors, and sales staff with automated end-of-month payroll exports.',
      badge: 'Payroll & Splits'
    },
    {
      id: 'f5',
      category: 'mobile',
      icon: Smartphone,
      title: 'White-Label Member Mobile App',
      description: 'Give your athletes a high-octane branded app for class bookings, live occupancy meters, workout logging, and mobile barcode check-ins.',
      badge: 'iOS & Android'
    },
    {
      id: 'f6',
      category: 'ai',
      icon: BarChart3,
      title: 'Peak Occupancy & Capacity Forecasting',
      description: 'Predict exact gym rush hours and machine bottlenecks based on seasonal patterns, weather, and class enrollments to optimize staff allocation.',
      badge: 'Forecasting'
    }
  ];

  const filteredFeatures = selectedCategory === 'all' 
    ? featureItems 
    : featureItems.filter(f => f.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Platform Capabilities</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
          Everything You Need to Forge a Stronger Business
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          Engineered for high-volume gym operators who demand military-grade reliability, cutting-edge AI forecasting, and effortless member experiences.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { id: 'all', label: 'All Modules' },
          { id: 'ai', label: 'AI & Intelligence' },
          { id: 'ops', label: 'Operations & Billing' },
          { id: 'hardware', label: 'Access Control' },
          { id: 'mobile', label: 'Member Experience' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id as any)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === tab.id
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                : 'bg-[#101726] text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.id}
              className="rounded-3xl bg-[#0f1524] border border-slate-800/90 p-8 flex flex-col justify-between hover:border-orange-500/40 transition-all group hover:shadow-xl hover:shadow-orange-950/20"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors font-['Space_Grotesk']">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-orange-400">
                <span>Integrated into all plans</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep-Dive Interactive Showcase */}
      <div className="rounded-3xl bg-gradient-to-br from-[#101728] to-[#0a0f1b] border border-slate-800 p-8 sm:p-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Live System Simulator</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] mt-1">
              Test FitForge Intelligence in Real-Time
            </h3>
          </div>
          <div className="flex items-center gap-2 bg-[#090d16] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveInteractiveSim('churn')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeInteractiveSim === 'churn' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Churn Predictor
            </button>
            <button
              onClick={() => setActiveInteractiveSim('gate')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeInteractiveSim === 'gate' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Gate Access Loop
            </button>
            <button
              onClick={() => setActiveInteractiveSim('revenue')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeInteractiveSim === 'revenue' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Auto-Recovery
            </button>
          </div>
        </div>

        {/* Interactive View Box */}
        <div className="p-6 rounded-2xl bg-[#070b14] border border-slate-800">
          {activeInteractiveSim === 'churn' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-sm font-bold text-white">Simulated Pattern: Derrick Miller (Premium Member)</span>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  Risk Level: 88% Critical
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Pattern detected: 0 visits logged in past 19 days. Past attendance average was 3.5 visits/week. Immediate intervention triggered.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <span className="text-slate-500 block">Step 1</span>
                  <span className="text-slate-200 font-bold">Inactivity Flagged (Day 14)</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <span className="text-slate-500 block">Step 2</span>
                  <span className="text-orange-400 font-bold">SMS Win-Back Dispatched</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs">
                  <span className="text-emerald-400 block">Step 3</span>
                  <span className="text-emerald-300 font-bold">1-on-1 PT Session Booked</span>
                </div>
              </div>
            </div>
          )}

          {activeInteractiveSim === 'gate' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Biometric & RFID Turnstile Stream</span>
                <span className="text-xs text-emerald-400 font-mono">0.08s LATENCY</span>
              </div>
              <div className="font-mono text-xs text-slate-300 space-y-1 bg-black/40 p-4 rounded-xl border border-slate-800">
                <div>[08:14:02] RFID_SCAN: ID #4801 (Jackson Reed) → PERMISSION: GRANTED (Elite Active)</div>
                <div>[08:14:03] GATE_RELAY: Solenoid Open → Barrier Disengaged</div>
                <div>[08:14:05] SENSOR_TRIP: Member passed turnstile → Status: CHECKED_IN</div>
                <div className="text-emerald-400">[08:14:06] CLOUD_SYNC: Dashboard occupancy incremented (142 Active)</div>
              </div>
            </div>
          )}

          {activeInteractiveSim === 'revenue' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Smart Dunning & Payment Recovery Engine</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                  82.4% Recovery Rate
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                  <span className="text-slate-400">Declined Transaction</span>
                  <div className="text-white font-bold text-sm">₹9,999.00 (Insufficient Funds • 02:00 AM)</div>
                  <p className="text-slate-400 text-[11px] pt-1">Standard processors fail and cancel the sub. FitForge holds access and initiates smart retry window.</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                  <span className="text-emerald-400">Smart Retry (09:15 AM on Payday)</span>
                  <div className="text-white font-bold text-sm">Successfully Settled (+₹9,999.00)</div>
                  <p className="text-emerald-200/80 text-[11px] pt-1">Automated receipt dispatched. Zero manual employee friction.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
