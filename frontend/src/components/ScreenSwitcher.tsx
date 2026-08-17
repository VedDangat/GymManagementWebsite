import React from 'react';
import { AppScreen } from '../types';
import { Layers, LayoutDashboard, Sparkles, CreditCard, Users, Mail, LogIn, UserPlus, KeyRound, Home } from 'lucide-react';

interface ScreenSwitcherProps {
  currentScreen: AppScreen;
  onSelectScreen: (screen: AppScreen) => void;
}

export const ScreenSwitcher: React.FC<ScreenSwitcherProps> = ({ currentScreen, onSelectScreen }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const screens: { id: AppScreen; label: string; icon: any; category: string }[] = [
    { id: 'home', label: '1. Home Landing', icon: Home, category: 'Public' },
    { id: 'features', label: '2. Features', icon: Sparkles, category: 'Public' },
    { id: 'memberships', label: '3. Memberships & Pricing', icon: CreditCard, category: 'Public' },
    { id: 'trainers', label: '4. Elite Trainers', icon: Users, category: 'Public' },
    { id: 'contact', label: '5. Contact Us', icon: Mail, category: 'Public' },
    { id: 'login', label: '6. Member & Admin Login', icon: LogIn, category: 'Auth' },
    { id: 'register', label: '7. Multi-step Register', icon: UserPlus, category: 'Auth' },
    { id: 'forgot-password', label: '8. Password Reset', icon: KeyRound, category: 'Auth' },
    { id: 'admin', label: '9. Admin Dashboard Portal', icon: LayoutDashboard, category: 'Portal' },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="mb-3 w-72 bg-[#0d121f]/95 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-3 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">Screen Navigator (9 Screens)</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-slate-400 hover:text-white px-1.5 py-0.5 rounded hover:bg-slate-800"
            >
              ✕
            </button>
          </div>

          <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
            {screens.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  id={`screen-nav-${item.id}`}
                  onClick={() => {
                    onSelectScreen(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold shadow-md shadow-orange-900/30'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        id="toggle-screen-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#101726]/90 hover:bg-[#162035] text-slate-200 border border-orange-500/40 shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 group"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-sm shadow-orange-500 animate-ping" />
        <span className="text-xs font-semibold tracking-wide text-slate-100 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-orange-400 group-hover:rotate-45 transition-transform" />
          <span>Switch Screen ({screens.findIndex(s => s.id === currentScreen) + 1}/9)</span>
        </span>
      </button>
    </div>
  );
};
