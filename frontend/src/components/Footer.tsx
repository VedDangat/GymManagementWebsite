import React from 'react';
import { AppScreen } from '../types';
import { Flame, Shield, ArrowUpRight, Heart, Activity, CheckCircle2, MapPin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (screen: AppScreen) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#060911] border-t border-slate-800/80 text-slate-400 text-xs mt-24">
      {/* Top Pre-Footer CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-950/40 via-[#121929] to-slate-900 border border-orange-500/20 p-8 sm:p-12">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[11px] font-bold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5" />
                <span>Ready to Forge Your Advantage?</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
                Experience the gym intelligence engine that scales facilities effortlessly.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Join 500+ elite gym operators worldwide reducing member churn by 38% and automating daily operations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-xl shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 transition-all text-center"
              >
                Book Custom Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Brand column */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center shadow-md shadow-orange-600/30">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold text-white tracking-wider uppercase font-['Space_Grotesk']">
              Fit<span className="text-orange-500">Forge</span>
            </span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            The next-generation fitness operating system. Powering high-throughput check-ins, automated billing, predictive member retention, and comprehensive facility analytics.
          </p>
          <div className="flex items-center gap-3 text-slate-500 text-xs">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              System Status: All Services Operational (99.99%)
            </span>
          </div>
        </div>

        {/* Column 1 */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Platform</h4>
          <ul className="space-y-2">
            <li><button onClick={() => onNavigate('features')} className="hover:text-orange-400 transition-colors">Core Features</button></li>
            <li><button onClick={() => onNavigate('features')} className="hover:text-orange-400 transition-colors">Predictive AI Engine</button></li>
            <li><button onClick={() => onNavigate('features')} className="hover:text-orange-400 transition-colors">RFID & Turnstiles</button></li>
            <li><button onClick={() => onNavigate('admin')} className="hover:text-orange-400 transition-colors">Admin Dashboard</button></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Gym Solutions</h4>
          <ul className="space-y-2">
            <li><button onClick={() => onNavigate('memberships')} className="hover:text-orange-400 transition-colors">Pricing Plans</button></li>
            <li><button onClick={() => onNavigate('trainers')} className="hover:text-orange-400 transition-colors">Trainer Directory</button></li>
            <li><button onClick={() => onNavigate('register')} className="hover:text-orange-400 transition-colors">Member Onboarding</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-orange-400 transition-colors">Enterprise Migrations</button></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Support & Auth</h4>
          <ul className="space-y-2">
            <li><button onClick={() => onNavigate('login')} className="hover:text-orange-400 transition-colors">Portal Login</button></li>
            <li><button onClick={() => onNavigate('forgot-password')} className="hover:text-orange-400 transition-colors">Reset Password</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-orange-400 transition-colors">Contact Support</button></li>
            <li><span className="text-slate-500">API Documentation</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
        <div>
          © {new Date().getFullYear()} FitForge Technologies Inc. All rights reserved. Built for champions.
        </div>
        <div className="flex items-center gap-6">
          <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-400 cursor-pointer">Security Compliance (SOC2)</span>
        </div>
      </div>
    </footer>
  );
};
