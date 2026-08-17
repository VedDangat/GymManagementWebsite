export type AppScreen = 
  | 'home'
  | 'features'
  | 'memberships'
  | 'trainers'
  | 'contact'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'admin';

export type AdminTab = 
  | 'overview'
  | 'members'
  | 'trainers'
  | 'schedule'
  | 'reports'
  | 'settings';

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  experience: string;
  rating: number;
  reviewCount: number;
  activeClients: number;
  image: string;
  hourlyRate: number;
  category: 'Bodybuilding' | 'HIIT & Conditioning' | 'Mobility & Rehab' | 'Strength & Power';
  availability: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  badge?: string;
  features: string[];
  limitations?: string[];
  buttonText: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Basic' | 'Premium' | 'Elite';
  status: 'Active' | 'At Risk' | 'Overdue' | 'Checked In';
  joinDate: string;
  lastVisit: string;
  visitsThisMonth: number;
  assignedTrainer?: string;
  attendanceRiskScore: number; // 0-100 (higher = at risk)
}

export interface ActivityItem {
  id: string;
  memberName: string;
  memberAvatar: string;
  action: 'Check-in' | 'Class Booked' | 'Payment Success' | 'Plan Upgrade' | 'Failed Billing';
  details: string;
  time: string;
  status: 'success' | 'warning' | 'info' | 'alert';
}

export interface WorkoutClass {
  id: string;
  title: string;
  trainer: string;
  trainerImage: string;
  time: string;
  duration: string;
  capacity: number;
  enrolled: number;
  category: string;
  room: string;
  intensity: 'High' | 'Extreme' | 'Moderate' | 'Recovery';
}

export interface AIInsight {
  id: string;
  type: 'churn_alert' | 'capacity_peak' | 'revenue_opportunity' | 'trainer_load';
  title: string;
  description: string;
  metric: string;
  severity: 'high' | 'medium' | 'positive';
  recommendedAction: string;
  actionLabel: string;
}
