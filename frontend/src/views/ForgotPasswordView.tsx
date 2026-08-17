import React, { useState } from 'react';
import { AppScreen } from '../types';
import { 
  KeyRound, 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  Flame, 
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

interface ForgotPasswordViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSent(true);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Logo & Header */}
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
            Reset Password
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Enter your verified work or athlete email to receive secure recovery credentials.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-3xl bg-[#0f1524] border border-slate-800/90 p-8 shadow-2xl space-y-6 relative overflow-hidden">
          {isSent ? (
            <div className="space-y-6 text-center animate-in fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                  Recovery Email Dispatched
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  We sent password reset instructions to <span className="text-white font-bold">{email}</span>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#090d16] border border-slate-800 text-xs text-slate-400">
                Didn't receive it? Check your spam folder or wait {countdown > 0 ? `${countdown}s` : 'a few moments'} to resend.
              </div>

              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Login</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleReset} className="space-y-5 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                  Registered Email Address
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

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Send Reset Link</span>
              </button>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-orange-400 hover:text-orange-300 font-semibold"
                >
                  Contact Support
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
