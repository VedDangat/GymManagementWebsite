import React, { useState } from 'react';
import { AppScreen } from '../types';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck, 
  Flame, 
  Building2, 
  Compass
} from 'lucide-react';

interface ContactViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gymName: '',
    topic: 'Sales / Enterprise Demo',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        gymName: '',
        topic: 'Sales / Enterprise Demo',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5" />
          <span>Direct Operator Support</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
          Let's Build Something Relentless
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          Have questions about hardware turnstile relays, enterprise multi-location deployments, or custom member migrations? Our engineers are on standby.
        </p>
      </div>

      {/* Main Grid: Form + Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Interactive Form */}
        <div className="lg:col-span-7 rounded-3xl bg-[#0f1524] border border-slate-800/90 p-8 sm:p-10 relative overflow-hidden shadow-xl">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Send Us a Message
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Typical response time: Under 15 minutes during trading hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-3 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Message Dispatched!</h4>
                <p className="text-xs text-slate-300">
                  Thank you for reaching out. A Senior Solutions Architect will connect with you immediately.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="operator@ironforge.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Gym / Facility Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Athletic Club"
                      value={formData.gymName}
                      onChange={(e) => setFormData({ ...formData, gymName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (415) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Sales / Enterprise Demo">Sales & 14-Day Enterprise Demo</option>
                    <option value="Hardware Gate Integration">Turnstile & RFID Hardware Setup</option>
                    <option value="Database Migration">Mindbody / PushPress Data Migration</option>
                    <option value="Technical Support">Technical Support & API Webhooks</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                    How can we help your facility? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your member count, current software bottlenecks, or hardware requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Info Cards & Stylized Map */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick info cards */}
          <div className="rounded-3xl bg-[#0f1524] border border-slate-800/90 p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="text-slate-400 font-medium uppercase tracking-wider text-[10px]">Headquarters</div>
                <div className="text-sm font-bold text-white mt-0.5">FitForge Technology Tower</div>
                <div className="text-slate-400 mt-0.5">548 Market Street, Suite 9200<br />San Francisco, CA 94104</div>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="text-slate-400 font-medium uppercase tracking-wider text-[10px]">Direct Emails</div>
                <div className="text-slate-200 mt-0.5"><span className="text-slate-400">Sales:</span> sales@fitforge.io</div>
                <div className="text-slate-200 mt-0.5"><span className="text-slate-400">Engineering:</span> dev@fitforge.io</div>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="text-slate-400 font-medium uppercase tracking-wider text-[10px]">24/7 Operations Hotline</div>
                <div className="text-sm font-bold text-white mt-0.5">+1 (800) 849-FORGE</div>
                <div className="text-emerald-400 text-[11px] mt-0.5">Priority routing for Tier-2+ gyms</div>
              </div>
            </div>
          </div>

          {/* Interactive Stylized San Francisco Map Card */}
          <div className="rounded-3xl bg-[#090d16] border border-slate-800 p-6 relative overflow-hidden space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">San Francisco HQ Node</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Open Now • 08:30 AM PST
              </span>
            </div>

            {/* Stylized vector map graphic */}
            <div className="relative h-44 rounded-2xl bg-[#0d1424] border border-slate-800/80 overflow-hidden flex items-center justify-center bg-grid-pattern">
              {/* Radial city grid lines */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <div className="w-64 h-64 border border-orange-500/20 rounded-full" />
                <div className="w-40 h-40 border border-orange-500/30 rounded-full absolute" />
                <div className="w-20 h-20 border border-orange-500/40 rounded-full absolute" />
              </div>

              {/* Pin Marker */}
              <div className="relative z-10 flex flex-col items-center animate-bounce">
                <div className="px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold shadow-lg shadow-orange-600/50 flex items-center gap-1">
                  <MapPin className="w-3 h-3 fill-white" />
                  <span>FitForge HQ</span>
                </div>
                <div className="w-2 h-2 bg-orange-500 rotate-45 -mt-1" />
              </div>

              <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 font-mono">
                37.7891° N, 122.4014° W
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
