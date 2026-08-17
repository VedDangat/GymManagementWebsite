import React, { useState } from 'react';
import { AppScreen } from '../types';
import { 
  Flame, 
  Lock, 
  Mail, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Sparkles,
  UserCheck
} from 'lucide-react';

interface LoginViewProps {
  onNavigate: (screen: AppScreen) => void;
  onLoginSuccess?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onNavigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('alex.mercer@fitforge.io');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      onNavigate('admin');
    }, 600);
  };

  const handleQuickFill = (role: 'admin' | 'trainer' | 'member') => {
    if (role === 'admin') {
      setEmail('alex.mercer@fitforge.io');
      setPassword('adminPass123!');
    } else if (role === 'trainer') {
      setEmail('marcus.vance@fitforge.io');
      setPassword('coachSecret99');
    } else {
      setEmail('j.reed@velocity.io');
      setPassword('memberAccess77');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Top Logo & Title */}
        <div className="text-center space-y-2">
          <div 
            onClick={() => onNavigate('home')} 
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/30 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-extrabold text-white tracking-wider uppercase font-['Space_Grotesk']">
              Fit<span className="text-orange-500">Forge</span>
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] pt-2">
            Welcome Back
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Sign in to access your gym intelligence dashboard & operations.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl bg-[#0f1524] border border-slate-800/90 p-8 shadow-2xl space-y-6 relative overflow-hidden">
          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  required
                  type="email"
                  placeholder="operator@fitforge.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-xs text-orange-400 hover:text-orange-300 font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-xs text-slate-300 font-medium">Keep me signed in</span>
              </label>
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                256-Bit SSL
              </span>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick 1-click Demo Fillers */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
              ⚡ Quick Demo Profiles:
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('admin')}
                className="px-2 py-1.5 rounded-lg bg-slate-800/80 hover:bg-orange-600/20 text-slate-300 hover:text-orange-400 border border-slate-700/60 text-[10px] font-bold transition-all"
              >
                Director
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('trainer')}
                className="px-2 py-1.5 rounded-lg bg-slate-800/80 hover:bg-orange-600/20 text-slate-300 hover:text-orange-400 border border-slate-700/60 text-[10px] font-bold transition-all"
              >
                Trainer
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('member')}
                className="px-2 py-1.5 rounded-lg bg-slate-800/80 hover:bg-orange-600/20 text-slate-300 hover:text-orange-400 border border-slate-700/60 text-[10px] font-bold transition-all"
              >
                Athlete
              </button>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center text-xs text-slate-400">
          Don't have a gym facility account?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="text-orange-400 hover:text-orange-300 font-bold underline ml-1"
          >
            Start 14-Day Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};
