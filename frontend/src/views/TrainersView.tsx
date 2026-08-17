import React, { useState } from 'react';
import { AppScreen, Trainer } from '../types';
import { TRAINERS_DATA } from '../data/mockData';
import { 
  Star, 
  Users, 
  Calendar, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Flame, 
  X, 
  Dumbbell, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface TrainersViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const TrainersView: React.FC<TrainersViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingSlot, setBookingSlot] = useState<string>('');
  const [diagnosticModalOpen, setDiagnosticModalOpen] = useState(false);

  const categories = ['All', 'Strength & Power', 'HIIT & Conditioning', 'Mobility & Rehab', 'Bodybuilding'];

  const filteredTrainers = selectedCategory === 'All'
    ? TRAINERS_DATA
    : TRAINERS_DATA.filter(t => t.category === selectedCategory);

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedTrainer(null);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5" />
          <span>Performance Specialists</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
          Elite Professionals
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          Our world-class coaches combine Olympic-level mechanics, biomechanical science, and ruthless motivation to unlock your peak potential.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                : 'bg-[#101726] text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {cat === 'All' ? 'All Trainers' : cat}
          </button>
        ))}
      </div>

      {/* Trainers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredTrainers.map((trainer) => (
          <div
            key={trainer.id}
            className="rounded-3xl bg-[#0f1524] border border-slate-800/90 overflow-hidden flex flex-col justify-between hover:border-orange-500/40 transition-all hover:shadow-2xl hover:shadow-orange-950/20 group"
          >
            <div>
              {/* Photo Frame with Aspect Ratio */}
              <div className="relative h-72 overflow-hidden bg-slate-900">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1524] via-transparent to-transparent" />
                
                {/* Rating Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#090d16]/90 backdrop-blur-md border border-slate-700/80 text-white text-xs font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{trainer.rating.toFixed(1)}</span>
                  <span className="text-slate-400 text-[10px]">({trainer.reviewCount})</span>
                </div>

                {/* Category Tag */}
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-orange-600/90 text-white text-[11px] font-extrabold uppercase tracking-wider">
                  {trainer.category}
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors font-['Space_Grotesk']">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-semibold text-orange-400/90 mt-0.5">{trainer.role}</p>
                </div>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {trainer.bio}
                </p>

                {/* Specialties Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trainer.specialties.slice(0, 3).map((spec, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 text-[10px] font-medium border border-slate-700/60"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Rate</span>
                <span className="text-base font-extrabold text-white font-['Space_Grotesk']">
                  ₹{trainer.hourlyRate.toLocaleString('en-IN')}<span className="text-xs text-slate-400 font-normal">/hr</span>
                </span>
              </div>

              <button
                id={`book-trainer-${trainer.id}`}
                onClick={() => {
                  setSelectedTrainer(trainer);
                  setBookingSlot(trainer.availability[0] || '');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 shadow-md shadow-orange-600/20 transition-all flex items-center gap-1.5"
              >
                <span>Book Coach</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Free Diagnostic Assessment Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-950/40 via-[#131b2c] to-slate-900 border border-orange-500/30 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Complimentary 15-Minute Athletic Diagnostic</span>
          </div>
          <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
            Not sure which coach matches your specific goals?
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm">
            Meet with our Head of Performance for a 1-on-1 body composition, bar velocity, and mobility screening to match the optimal trainer.
          </p>
        </div>
        <button
          onClick={() => setDiagnosticModalOpen(true)}
          className="px-6 py-3.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white shadow-lg shadow-orange-600/30 shrink-0 transition-all flex items-center gap-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Book Diagnostic Assessment</span>
        </button>
      </div>

      {/* Trainer Booking Modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1524] border border-orange-500/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedTrainer(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Session Confirmed!
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-xs mx-auto">
                  You are booked with <span className="text-white font-bold">{selectedTrainer.name}</span>. A calendar invite and mobile reminder have been dispatched.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <img
                    src={selectedTrainer.image}
                    alt={selectedTrainer.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                      Book with {selectedTrainer.name}
                    </h3>
                    <p className="text-xs text-orange-400 font-semibold">{selectedTrainer.role}</p>
                    <span className="text-xs text-slate-400">₹{selectedTrainer.hourlyRate.toLocaleString('en-IN')} / 60-min session</span>
                  </div>
                </div>

                <form onSubmit={handleBookSession} className="space-y-4 text-xs">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Select Available Time Slot
                    </label>
                    <select
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                    >
                      {selectedTrainer.availability.map((slot, i) => (
                        <option key={i} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Jackson Reed"
                        defaultValue="Jackson Reed"
                        className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                        Your Email
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="athlete@domain.com"
                        defaultValue="j.reed@velocity.io"
                        className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
                      Session Focus & Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Squat bar velocity analysis and shoulder prehab"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition-all"
                  >
                    Confirm & Reserve Session (₹{selectedTrainer.hourlyRate.toLocaleString('en-IN')})
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Diagnostic Modal */}
      {diagnosticModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1524] border border-orange-500/40 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setDiagnosticModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                Book Diagnostic Assessment
              </h3>
              <p className="text-xs text-slate-400">
                15 minutes with our head conditioning staff to evaluate joint range of motion, strength goals, and coach matching.
              </p>
            </div>
            <div className="space-y-3 text-xs">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
              <button
                onClick={() => {
                  alert('Diagnostic requested! We will call you within 2 business hours.');
                  setDiagnosticModalOpen(false);
                }}
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
