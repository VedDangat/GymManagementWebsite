import React, { useState } from 'react';
import { AppScreen, AdminTab, Member, WorkoutClass } from '../../types';
import { 
  HOTLINK_IMAGES, 
  MEMBERS_DATA, 
  WORKOUT_CLASSES, 
  ACTIVITY_LOGS, 
  AI_INSIGHTS, 
  REVENUE_TREND,
  TRAINERS_DATA 
} from '../../data/mockData';
import { 
  Flame, 
  LayoutDashboard, 
  Users, 
  Dumbbell, 
  Calendar, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus, 
  Search, 
  Bell, 
  TrendingUp, 
  Radio, 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  ChevronRight, 
  ArrowUpRight, 
  Clock, 
  Filter, 
  MoreVertical, 
  X, 
  Sparkles, 
  ExternalLink,
  Shield,
  CreditCard
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (screen: AppScreen) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [revenueTimeframe, setRevenueTimeframe] = useState<'Today' | 'Week' | 'Month'>('Week');
  const [searchQuery, setSearchQuery] = useState('');
  const [memberStatusFilter, setMemberStatusFilter] = useState<'All' | 'Checked In' | 'Active' | 'At Risk' | 'Overdue'>('All');
  
  // Modals and Drawers
  const [newWorkoutModalOpen, setNewWorkoutModalOpen] = useState(false);
  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  
  // Dynamic state for live interaction
  const [membersList, setMembersList] = useState<Member[]>(MEMBERS_DATA);
  const [classList, setClassList] = useState<WorkoutClass[]>(WORKOUT_CLASSES);
  const [aiInsightsList, setAiInsightsList] = useState(AI_INSIGHTS);
  const [activeNowCount, setActiveNowCount] = useState(142);
  const [alertSuccessMessage, setAlertSuccessMessage] = useState<string | null>(null);

  // New Workout Form State
  const [newWorkout, setNewWorkout] = useState({
    title: '',
    trainer: 'Marcus Vance',
    time: '06:00 PM - 07:15 PM',
    duration: '75 min',
    capacity: 20,
    category: 'Strength',
    room: 'Main Rig #1',
    intensity: 'High' as const
  });

  // Add Member Form State
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    plan: 'Premium' as const,
    assignedTrainer: 'Marcus Vance'
  });

  const handleCreateWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkout.title) return;
    const trainerObj = TRAINERS_DATA.find(t => t.name === newWorkout.trainer) || TRAINERS_DATA[0];
    const created: WorkoutClass = {
      id: `CLS-${Math.floor(Math.random() * 900) + 100}`,
      title: newWorkout.title,
      trainer: newWorkout.trainer,
      trainerImage: trainerObj.image,
      time: newWorkout.time,
      duration: newWorkout.duration,
      capacity: Number(newWorkout.capacity),
      enrolled: 1,
      category: newWorkout.category,
      room: newWorkout.room,
      intensity: newWorkout.intensity
    };
    setClassList([created, ...classList]);
    setNewWorkoutModalOpen(false);
    setNewWorkout({
      title: '',
      trainer: 'Marcus Vance',
      time: '06:00 PM - 07:15 PM',
      duration: '75 min',
      capacity: 20,
      category: 'Strength',
      room: 'Main Rig #1',
      intensity: 'High'
    });
    setAlertSuccessMessage(`Workout class "${created.title}" scheduled successfully!`);
    setTimeout(() => setAlertSuccessMessage(null), 3500);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.email) return;
    const added: Member = {
      id: `MEM-${Math.floor(Math.random() * 9000) + 1000}`,
      name: newMember.name,
      email: newMember.email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      plan: newMember.plan,
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      lastVisit: 'Just joined',
      visitsThisMonth: 0,
      assignedTrainer: newMember.assignedTrainer,
      attendanceRiskScore: 0
    };
    setMembersList([added, ...membersList]);
    setAddMemberModalOpen(false);
    setAlertSuccessMessage(`Member "${added.name}" registered successfully.`);
    setTimeout(() => setAlertSuccessMessage(null), 3500);
  };

  const handleLaunchCampaign = (insightId: string) => {
    setAiInsightsList(prev => prev.filter(i => i.id !== insightId));
    setAlertSuccessMessage('AI Win-Back sequence deployed to 14 dormant members!');
    setTimeout(() => setAlertSuccessMessage(null), 3500);
  };

  const filteredMembers = membersList.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = memberStatusFilter === 'All' ? true : m.status === memberStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col md:flex-row antialiased">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#090e1a] border-r border-slate-800/80 flex flex-col justify-between shrink-0 p-4">
        <div className="space-y-6">
          {/* Brand */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 px-2 py-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/30">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-extrabold text-white tracking-wider uppercase font-['Space_Grotesk']">
                Fit<span className="text-orange-500">Forge</span>
              </span>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Admin Portal</span>
              </div>
            </div>
          </div>

          {/* Quick Action: New Workout */}
          <button
            id="admin-new-workout-btn"
            onClick={() => setNewWorkoutModalOpen(true)}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/25 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>+ New Workout</span>
          </button>

          {/* Nav Items */}
          <nav className="space-y-1 text-xs">
            {[
              { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'members', label: 'Members', icon: Users, badge: membersList.length.toString() },
              { id: 'trainers', label: 'Trainers', icon: Dumbbell, badge: '4' },
              { id: 'schedule', label: 'Class Schedule', icon: Calendar, badge: classList.length.toString() },
              { id: 'reports', label: 'Revenue & Reports', icon: BarChart3 },
              { id: 'settings', label: 'Facility Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`admin-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold transition-all ${
                    isActive
                      ? 'bg-orange-600/15 text-orange-400 border border-orange-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-orange-400' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      isActive ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Profile / Footer */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#0e1424] border border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <img
                src={HOTLINK_IMAGES.adminMercer}
                alt="Alex Mercer"
                className="w-9 h-9 rounded-xl object-cover border border-slate-700"
                referrerPolicy="no-referrer"
              />
              <div className="text-left text-xs">
                <div className="font-bold text-white leading-tight">Alex Mercer</div>
                <div className="text-[10px] text-orange-400">Facility Director</div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('login')}
              title="Logout"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="w-full text-center text-[11px] text-slate-500 hover:text-orange-400 flex items-center justify-center gap-1 py-1"
          >
            <span>Exit to Public Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 bg-[#090e1a]/80 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search athletes, RFID codes, classes (Ctrl + K)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0e1424] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Facility Selector */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0e1424] border border-slate-800 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Downtown Flagship • SF</span>
            </div>

            {/* Notification Center */}
            <div className="relative">
              <button
                id="admin-notifications-btn"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl bg-[#0e1424] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
              >
                <Bell className="w-4 h-4" />
                {aiInsightsList.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {aiInsightsList.length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Drawer */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0e1424] border border-orange-500/40 rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in duration-150 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Operations Feed ({aiInsightsList.length} Alerts)
                    </span>
                    <button onClick={() => setNotificationsOpen(false)} className="text-xs text-slate-400">✕</button>
                  </div>
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {aiInsightsList.map((item) => (
                      <div key={item.id} className="p-3 rounded-xl bg-[#070b14] border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between font-bold text-white">
                          <span>{item.title}</span>
                          <span className="text-[10px] text-rose-400">High Priority</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{item.description}</p>
                        <button
                          onClick={() => {
                            handleLaunchCampaign(item.id);
                            setNotificationsOpen(false);
                          }}
                          className="mt-2 text-[10px] font-bold text-orange-400 hover:underline block"
                        >
                          → {item.actionLabel}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* + Add Member Shortcut */}
            <button
              onClick={() => setAddMemberModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-all flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">Add Member</span>
            </button>
          </div>
        </header>

        {/* Dynamic Alert Banner */}
        {alertSuccessMessage && (
          <div className="mx-6 mt-4 p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-between animate-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{alertSuccessMessage}</span>
            </div>
            <button onClick={() => setAlertSuccessMessage(null)} className="text-slate-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Content Tabs */}
        <div className="p-4 sm:p-6 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* KPI 1 */}
                <div className="rounded-2xl bg-[#0d1322] border border-slate-800/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Members</span>
                    <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk']">
                      2,845
                    </span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      +4.2%
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500">Active recurring memberships</div>
                </div>

                {/* KPI 2 */}
                <div className="rounded-2xl bg-[#0d1322] border border-slate-800/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Active Now in Club</span>
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Radio className="w-4 h-4 animate-pulse" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk']">
                      {activeNowCount}
                    </span>
                    <span className="text-xs font-bold text-slate-300">57% Capacity</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[57%]" />
                  </div>
                </div>

                {/* KPI 3 */}
                <div className="rounded-2xl bg-[#0d1322] border border-slate-800/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Today's Check-ins</span>
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                      <Clock className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk']">
                      684
                    </span>
                    <span className="text-xs font-bold text-emerald-400">+18% vs avg</span>
                  </div>
                  <div className="text-[11px] text-slate-500">Across 3 turnstiles & gates</div>
                </div>

                {/* KPI 4 */}
                <div className="rounded-2xl bg-[#0d1322] border border-slate-800/80 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Monthly Revenue</span>
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk']">
                      ₹9,96,000
                    </span>
                    <span className="text-xs font-bold text-emerald-400">+12.8%</span>
                  </div>
                  <div className="text-[11px] text-slate-500">MRR target on track (₹10,40,000)</div>
                </div>
              </div>

              {/* Middle Row: Revenue Chart & Predictive AI Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Revenue Trend Chart Card */}
                <div className="lg:col-span-8 rounded-3xl bg-[#0d1322] border border-slate-800/80 p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                        Revenue Trend & Check-in Volume
                      </h3>
                      <p className="text-xs text-slate-400">Daily dues settlement & athlete foot traffic</p>
                    </div>

                    <div className="flex items-center gap-1 bg-[#070b14] p-1 rounded-xl border border-slate-800">
                      {(['Today', 'Week', 'Month'] as const).map((tf) => (
                        <button
                          key={tf}
                          onClick={() => setRevenueTimeframe(tf)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            revenueTimeframe === tf ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Bar/Column Chart */}
                  <div className="h-60 pt-4 flex items-end justify-between gap-2 sm:gap-4 px-2">
                    {REVENUE_TREND.map((item, idx) => {
                      const maxRev = 6500;
                      const heightPct = (item.revenue / maxRev) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                          {/* Tooltip on hover */}
                          <div className="absolute -top-12 bg-slate-900 border border-slate-700 text-white text-[10px] font-bold py-1 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-xl">
                            ₹{item.revenue.toLocaleString('en-IN')} • {item.checkIns} visits
                          </div>

                          <div className="w-full max-w-[42px] bg-slate-800/60 rounded-t-xl overflow-hidden h-44 flex items-end">
                            <div
                              className="w-full bg-gradient-to-t from-orange-600 to-amber-400 rounded-t-xl group-hover:brightness-125 transition-all duration-500"
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-semibold text-slate-400">{item.day}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-md bg-gradient-to-r from-orange-600 to-amber-400" />
                        <span>Daily Settled Revenue (₹)</span>
                      </span>
                    </div>
                    <span className="text-emerald-400 font-semibold">Peak Day: Saturday (₹48,800)</span>
                  </div>
                </div>

                {/* Right: Smart AI Insights Widget */}
                <div className="lg:col-span-4 rounded-3xl bg-[#0d1322] border border-slate-800/80 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-orange-400" />
                        <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                          Smart Insights
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400">
                        AI Active
                      </span>
                    </div>

                    <div className="space-y-3">
                      {aiInsightsList.slice(0, 2).map((insight) => (
                        <div
                          key={insight.id}
                          className="p-3.5 rounded-2xl bg-[#070b14] border border-slate-800 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-bold text-white">{insight.title}</span>
                            <span className="text-[10px] font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">
                              Alert
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">
                            {insight.description}
                          </p>
                          <button
                            onClick={() => handleLaunchCampaign(insight.id)}
                            className="w-full py-2 rounded-xl bg-orange-600/20 hover:bg-orange-600 text-orange-300 hover:text-white font-bold text-[11px] transition-all"
                          >
                            {insight.actionLabel}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Membership Distribution Donut Summary */}
                  <div className="pt-3 border-t border-slate-800">
                    <div className="text-xs font-bold text-slate-300 mb-2">Membership Distribution</div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 rounded-xl bg-[#070b14] border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Pro/Prem</span>
                        <span className="text-sm font-bold text-orange-400">54%</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b14] border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Elite</span>
                        <span className="text-sm font-bold text-amber-400">28%</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b14] border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Basic</span>
                        <span className="text-sm font-bold text-slate-300">18%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom: Live Activity & Member Check-in Table */}
              <div className="rounded-3xl bg-[#0d1322] border border-slate-800/80 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                      Live Member Activity & Check-ins
                    </h3>
                    <p className="text-xs text-slate-400">Real-time turnstile events and risk monitors</p>
                  </div>

                  {/* Filter tabs */}
                  <div className="flex items-center gap-1 bg-[#070b14] p-1 rounded-xl border border-slate-800 overflow-x-auto">
                    {(['All', 'Checked In', 'Active', 'At Risk', 'Overdue'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setMemberStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                          memberStatusFilter === st ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-4">Member</th>
                        <th className="py-3 px-4">Plan Tier</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Check-in</th>
                        <th className="py-3 px-4">Visits (Mo)</th>
                        <th className="py-3 px-4">Assigned Coach</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredMembers.map((member) => (
                        <tr key={member.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={member.avatar}
                                alt={member.name}
                                className="w-8 h-8 rounded-full object-cover border border-slate-700"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <div className="font-bold text-white">{member.name}</div>
                                <div className="text-[10px] text-slate-400">{member.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-slate-200">{member.plan}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              member.status === 'Checked In'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : member.status === 'At Risk'
                                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                                : member.status === 'Overdue'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-slate-800 text-slate-300'
                            }`}>
                              {member.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-300 font-mono text-[11px]">
                            {member.lastVisit}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-white">
                            {member.visitsThisMonth}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">
                            {member.assignedTrainer || '—'}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => setSelectedMember(member)}
                              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-orange-600 text-slate-300 hover:text-white font-bold transition-all"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Members Management Tab */}
          {activeTab === 'members' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                    Member Roster Management
                  </h3>
                  <p className="text-xs text-slate-400">Search, edit, or register facility athletes.</p>
                </div>
                <button
                  onClick={() => setAddMemberModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-600/30"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Register New Athlete</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {membersList.map((m) => (
                  <div key={m.id} className="p-5 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <div className="font-bold text-white">{m.name}</div>
                          <div className="text-[10px] text-slate-400">{m.id}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                        {m.plan}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 space-y-1">
                      <div>Email: <span className="text-slate-200">{m.email}</span></div>
                      <div>Last active: <span className="text-slate-200">{m.lastVisit}</span></div>
                      <div>Assigned coach: <span className="text-orange-400">{m.assignedTrainer || 'None'}</span></div>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => setSelectedMember(m)}
                        className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          alert(`Message dispatched to ${m.name}`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-orange-600/20 text-orange-400 text-xs font-semibold hover:bg-orange-600 hover:text-white"
                      >
                        Message
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                    Live Class Schedule & Roster
                  </h3>
                  <p className="text-xs text-slate-400">Class capacity limits and trainer rosters.</p>
                </div>
                <button
                  onClick={() => setNewWorkoutModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-600/30"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Schedule Workout Class</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {classList.map((cls) => (
                  <div key={cls.id} className="p-6 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-orange-600/20 text-orange-400">
                          {cls.category} • {cls.intensity} Intensity
                        </span>
                        <h4 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-2">{cls.title}</h4>
                        <div className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                          <span>🕒 {cls.time}</span>
                          <span>📍 {cls.room}</span>
                        </div>
                      </div>
                      <img src={cls.trainerImage} alt={cls.trainer} className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Coach: <strong className="text-white">{cls.trainer}</strong></span>
                        <span>{cls.enrolled} / {cls.capacity} Athletes Enrolled</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-orange-500 h-full"
                          style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trainers Tab */}
          {activeTab === 'trainers' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Coach Roster & Commission Splits
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {TRAINERS_DATA.map((t) => (
                  <div key={t.id} className="p-5 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-3">
                    <img src={t.image} alt={t.name} className="w-full h-44 object-cover rounded-xl" />
                    <div className="font-bold text-white text-base">{t.name}</div>
                    <div className="text-xs text-orange-400 font-semibold">{t.role}</div>
                    <div className="text-xs text-slate-400">Active Clients: <strong className="text-white">{t.activeClients}</strong></div>
                    <div className="text-xs text-slate-400">Commission Rate: <strong className="text-emerald-400">75% (₹{(t.hourlyRate * 0.75).toLocaleString('en-IN')}/hr)</strong></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Facility Financials & Access Reports
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Gross Annual Run-Rate</div>
                  <div className="text-2xl font-bold text-white font-['Space_Grotesk']">₹1,19,52,000</div>
                  <span className="text-xs text-emerald-400">+14% YoY</span>
                </div>
                <div className="p-5 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Average Churn Rate</div>
                  <div className="text-2xl font-bold text-white font-['Space_Grotesk']">0.6% / mo</div>
                  <span className="text-xs text-emerald-400">Industry lowest</span>
                </div>
                <div className="p-5 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Turnstile Reliability</div>
                  <div className="text-2xl font-bold text-white font-['Space_Grotesk']">99.99%</div>
                  <span className="text-xs text-emerald-400">Zero offline failures</span>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Facility Configuration
              </h3>
              <div className="p-6 rounded-2xl bg-[#0d1322] border border-slate-800 space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold uppercase">Gym Name</label>
                  <input type="text" defaultValue="Downtown Flagship • FitForge HQ" className="w-full px-4 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold uppercase">RFID Gate Controller IP</label>
                  <input type="text" defaultValue="192.168.1.140:8080 (Turnstile Suite A)" className="w-full px-4 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white font-mono" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold uppercase">AI Win-Back Auto-Trigger Threshold</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white">
                    <option>14 Days Inactivity (Recommended)</option>
                    <option>21 Days Inactivity</option>
                    <option>30 Days Inactivity</option>
                  </select>
                </div>
                <button
                  onClick={() => alert('Facility settings updated successfully!')}
                  className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
                >
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* + New Workout Class Modal */}
      {newWorkoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1524] border border-orange-500/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in zoom-in-95">
            <button
              onClick={() => setNewWorkoutModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-bold uppercase">
                <Dumbbell className="w-3.5 h-3.5" />
                <span>Class Builder</span>
              </div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                Schedule New Workout Class
              </h3>
            </div>

            <form onSubmit={handleCreateWorkout} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold uppercase text-[10px]">Class Title *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Olympic Snatch & Barbell Speed"
                  value={newWorkout.title}
                  onChange={(e) => setNewWorkout({ ...newWorkout, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Lead Coach</label>
                  <select
                    value={newWorkout.trainer}
                    onChange={(e) => setNewWorkout({ ...newWorkout, trainer: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:border-orange-500"
                  >
                    {TRAINERS_DATA.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Category</label>
                  <select
                    value={newWorkout.category}
                    onChange={(e) => setNewWorkout({ ...newWorkout, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white focus:border-orange-500"
                  >
                    <option>Strength</option>
                    <option>HIIT</option>
                    <option>Mobility</option>
                    <option>Bodybuilding</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Time Slot</label>
                  <input
                    type="text"
                    value={newWorkout.time}
                    onChange={(e) => setNewWorkout({ ...newWorkout, time: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white font-mono text-[11px]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Capacity</label>
                  <input
                    type="number"
                    value={newWorkout.capacity}
                    onChange={(e) => setNewWorkout({ ...newWorkout, capacity: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white text-[11px]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Room</label>
                  <input
                    type="text"
                    value={newWorkout.room}
                    onChange={(e) => setNewWorkout({ ...newWorkout, room: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090d16] border border-slate-700 text-white text-[11px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30"
              >
                Publish Class to Member App
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {addMemberModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1524] border border-orange-500/40 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setAddMemberModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                Register New Athlete
              </h3>
              <p className="text-xs text-slate-400">Issue gym access credentials and assign coach.</p>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold uppercase text-[10px]">Full Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Marcus Thorne"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold uppercase text-[10px]">Email *</label>
                <input
                  required
                  type="email"
                  placeholder="athlete@domain.com"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Plan Tier</label>
                  <select
                    value={newMember.plan}
                    onChange={(e) => setNewMember({ ...newMember, plan: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white"
                  >
                    <option value="Basic">Basic (₹3,999)</option>
                    <option value="Premium">Premium (₹9,999)</option>
                    <option value="Elite">Elite (₹23,999)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold uppercase text-[10px]">Assigned Coach</label>
                  <select
                    value={newMember.assignedTrainer}
                    onChange={(e) => setNewMember({ ...newMember, assignedTrainer: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-slate-700 text-white"
                  >
                    {TRAINERS_DATA.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30"
              >
                Register & Generate Barcode
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Member Details Drawer */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1524] border border-slate-700 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in zoom-in-95">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={selectedMember.avatar}
                alt={selectedMember.name}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-700"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                  {selectedMember.name}
                </h3>
                <span className="text-xs text-orange-400 font-semibold">{selectedMember.plan} Member</span>
                <div className="text-[11px] text-slate-400">{selectedMember.email}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs bg-[#090d16] p-4 rounded-2xl border border-slate-800">
              <div className="flex justify-between text-slate-300">
                <span>Member ID:</span>
                <span className="font-mono text-white font-bold">{selectedMember.id}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Status:</span>
                <span className="text-emerald-400 font-bold">{selectedMember.status}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Join Date:</span>
                <span className="text-white">{selectedMember.joinDate}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Visits This Month:</span>
                <span className="text-white font-bold">{selectedMember.visitsThisMonth} sessions</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Churn Risk Factor:</span>
                <span className={`font-bold ${selectedMember.attendanceRiskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {selectedMember.attendanceRiskScore}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-bold">
              <button
                onClick={() => {
                  alert(`Check-in logged for ${selectedMember.name}`);
                  setActiveNowCount(prev => prev + 1);
                  setSelectedMember(null);
                }}
                className="py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-center"
              >
                Log Manual Check-in
              </button>
              <button
                onClick={() => {
                  alert(`Direct reminder sent to ${selectedMember.email}`);
                  setSelectedMember(null);
                }}
                className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-center"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
