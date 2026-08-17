import React, { useState } from 'react';
import { AppScreen } from '../types';
import { Dumbbell, Flame, Menu, X, ArrowRight, LayoutDashboard, Sparkles, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentScreen, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; screen: AppScreen }[] = [
    { label: 'Features', screen: 'features' },
    { label: 'Memberships', screen: 'memberships' },
    { label: 'Trainers', screen: 'trainers' },
    { label: 'Contact', screen: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090d16]/85 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 p-[1.5px] shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0d121f] rounded-[10px] flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-500 group-hover:text-amber-400 transition-colors" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300 uppercase font-['Space_Grotesk']">
              Fit<span className="text-orange-500">Forge</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase -mt-1">
              Gym Intelligence
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#101726]/60 border border-slate-800/60 rounded-full px-4 py-1.5 backdrop-blur-md">
          <button
            onClick={() => onNavigate('home')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
              currentScreen === 'home'
                ? 'text-white bg-orange-600 shadow-sm shadow-orange-600/50'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            Home
          </button>
          {navLinks.map((link) => {
            const isActive = currentScreen === link.screen;
            return (
              <button
                key={link.screen}
                id={`nav-link-${link.screen}`}
                onClick={() => onNavigate(link.screen)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'text-white bg-orange-600 shadow-sm shadow-orange-600/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            id="nav-login-btn"
            onClick={() => onNavigate('login')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent hover:border-slate-700/60 transition-all flex items-center gap-2"
          >
            <span>Sign In</span>
          </button>

          <button
            id="nav-admin-btn"
            onClick={() => onNavigate('admin')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-orange-400 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 transition-all flex items-center gap-1.5 group"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-orange-400 group-hover:scale-110 transition-transform" />
            <span>Admin Portal</span>
          </button>

          <button
            id="nav-get-started-btn"
            onClick={() => onNavigate('register')}
            className="relative px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-lg shadow-orange-600/25 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => onNavigate('admin')}
            className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold"
          >
            <LayoutDashboard className="w-4 h-4" />
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0d121f] border-b border-slate-800 px-5 py-5 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              currentScreen === 'home' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Home
          </button>
          {navLinks.map((link) => (
            <button
              key={link.screen}
              onClick={() => {
                onNavigate(link.screen);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
                currentScreen === link.screen ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onNavigate('login');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs text-center"
            >
              Sign In
            </button>
            <button
              onClick={() => {
                onNavigate('register');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs text-center"
            >
              Start Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
