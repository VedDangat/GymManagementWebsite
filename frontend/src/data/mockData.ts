import { Trainer, PricingPlan, Member, ActivityItem, WorkoutClass, AIInsight } from '../types';

export const HOTLINK_IMAGES = {
  heroDashboard: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsDRJORuAJaItJp3dsyL1sjUVpTzrQBl2aVakhhSD4K4Byr17lVzpGm8pgFUdEo1vYCOp3LEVg9u9OYMVUgfonBbKvnuJTIrRJcRPaC0XY6dJ75Lid1aoYYT0Nh4vvOHB-OJW2DpeZqwdQS0PO56Jiq9P4GvXGKdzILI9LQmBi79p7LiWspT1Lh6bhMgVFZZi--Ujr3wCYF-jdf9q3LP6D5qdE2q2ApprDC8CUkBXNqu7uKzQpS9etcw',
  registrationBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsCoqG-dk6tHlPDapGC1WXdcpfsBpsIlDK1J5Xk8YcCU5KFvFH8DFA2ExQ1w8j__sbzu88JWEYHGM34NJ06gJGHwVJ8lCkzzn_OPgP7-nhTeCE2o6gYUlPaavNIOJbc3JvKk0Ij8awkfgBulsVD6M1Hd-EfbLasNzXXC8jhNQnVf4HU15dLNd8nuoOYfjFQD5zsOShAHThnNaYjeojGqcHAPCW7VK3qdHjUo48Ns7ogbWi99hXNHBc1g',
  registrationAthlete: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIlrST_BAqZ9j-7qv3VlY6Ha75gw1JHpEIamvy1gRJLCr7W5JGFiQ6SdHyxBXlSA9RYjxCrW8bqGQFCaOomRD81TN-nWee7hht3NJdGClpHJ6kovPitOzi0AjFghH0qZUHrG3o0AkHWPJflw2G5krapFP7xv-Gi4iKNplAwfyiBZ_iIFURf2feblF3PhoDw6XcyqMtwUmCUOaaqvophx2IYdUtLm2XYEer3pElPf1tUOHRigv7Dv8Riw',
  alexMercerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPctXAbPhItG-z9U1C-kSBgr8BQrOIjU2KW0ZIwYDQUnj-k8TzHmymPPD9GSQlTOHtDahZWnIDYx_GF4K9u-wd7tcrstwnxp7EXKSU-Ho5cSRsKAOI_qfRcTAggKw9p3qatynbmDWj0vqQDfptwqgJEnUan9BCVT0KFCR3P6fZlHiYb1GQjjRhOmbvjYZL6ksXI9yainporPn9B6-W1xyR0eQyIDpb7pw2DhldmudGDmHwNJm-PiBrzA',
  adminMercer: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRNIbxW5V8_2Z68IEfUVet5UdUqFUf2rfdpAzdcVaAFnd_FT02kDWxWhW-11fs2vyMR60tON6SR0ri9ZpkA5K2lfLSeKOdilxj2F-HjR2kPihLAZqAEOaOjg2SXtfnEynKESv6tpADnwg8GKL5Vb7L10H-Inmh6-3VV6Qp5I5Mn2MIj-ztr-WyqqVcJjKxCRgRBq-wK1w8E3ppcsj1B8lx6TartoBQ_zPzmUiuqzBc3bPQH3bVexBA1A',
  marcusVance: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFWXpIr2J2OHtKi8LRvD6ujYwdBvzXHEz_4Q2kntABYZ3FjKkOruqD8DJAGUIhdaIMwwOTIrfL57HIAYLmfalRxKbbXj11sDAETPcCeFNthDa1h3mVz1gl92CiYLulSFrg8o_s8mJg2Gj2RyYaaMScx6NsiuNUqOKzNU4mDPyevWPeaxYS3Q-3EWTF27ow6PTmEqukerk1vqXmcTETg_uBWiXf7HWEj38wwaP3g91qpq47kQzMAAD55Q',
  sarahJenkins: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZDZpo3xKTd30Twf06kQH449NtCAbpwbIgnpt_GDLpiOm_tVIByzDWZZSuuOjGHOT7-OKsPiQKhKRSaUZb6MwJWVfZKMI5BpAR5twgEdmB4MLPIDyUDCjzw0Wgn-Ru9kJYTIJjXiKErK19ae79osFdZvvU-yl1f_ZZ8DVZz1mXp6PMApD5U68GxSlGgU3oHmdi3xEO9jarx_2BYDf2Tc2gd0ttZLR7klzr17WX6st8w7BmLtFuIX6EXQ',
  davidChen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm4AxxjOgC-3j1e2w5tvJa-wbQhVZdVHdvF4nzQpP8uXg6WJ5j1ENkHdyuyqKkorP2iiASLqDirBveSldZPZymWdJLdiB0dZzpR6X_ARddFC49XuSkYCMgBvTpUYrIxk0wiZERF-XENi2XKj8VhOegF9P5gyfXmf15fR1lyt_REF-C9b8-Yygw12MdfJqbkr4zvg6j4Sdls2I-HPtrO2d_EWlGwxO97LWi08b05RUWXo8A2BsIG7_D_Q',
  elenaRostova: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbX-aUCgqRbn9uy6LaUPVX0w06TtNZU7eIGB59PnPgT7kv2-5QUZnUgQp8-eVALmeLecRtPHXxuI4m-7nNLIBxnsJFhG9DFhbNOHZ7hTnAAAN_o3IVoQ7jn6CQJsYy2H-zvh2J2JXASrtN-UQyPwHQ2Kl1Sd2OE3tcxhf_ESvjGgB9douVCILr3om8WjrW3lH79GCYoFVnUURg1aYoP6W9Dkf048rBJcImXnkiMevLdGCe9qabqC24pw'
};

export const TRAINERS_DATA: Trainer[] = [
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Head Strength & Conditioning Coach',
    bio: 'Former collegiate powerlifting champion with over 11 years coaching Olympic lifters and professional athletes. Specializes in explosive strength and bar velocity mechanics.',
    specialties: ['Olympic Weightlifting', 'Hypertrophy Periodization', 'Bar Velocity Tracking', 'Powerlifting'],
    experience: '11 Years Exp.',
    rating: 4.9,
    reviewCount: 142,
    activeClients: 48,
    image: HOTLINK_IMAGES.marcusVance,
    hourlyRate: 2500,
    category: 'Strength & Power',
    availability: ['Mon 07:00 AM - 12:00 PM', 'Wed 08:00 AM - 02:00 PM', 'Fri 06:00 AM - 01:00 PM', 'Sat 09:00 AM - 03:00 PM']
  },
  {
    id: 'sarah-jenkins',
    name: 'Sarah Jenkins',
    role: 'Lead Functional Movement & HIIT Specialist',
    bio: 'Ex-triathlete and certified kettlebell master. Sarah crafts high-metabolic functional training routines that push cardiovascular conditioning and lean power.',
    specialties: ['Metabolic Conditioning', 'Kettlebell Dynamics', 'Endurance Pacing', 'Athletic Agility'],
    experience: '8 Years Exp.',
    rating: 5.0,
    reviewCount: 188,
    activeClients: 62,
    image: HOTLINK_IMAGES.sarahJenkins,
    hourlyRate: 2200,
    category: 'HIIT & Conditioning',
    availability: ['Tue 06:30 AM - 12:30 PM', 'Thu 07:00 AM - 01:00 PM', 'Fri 08:00 AM - 04:00 PM', 'Sat 08:00 AM - 01:00 PM']
  },
  {
    id: 'david-chen',
    name: 'David Chen',
    role: 'Mobility, Rehab & Spine Specialist',
    bio: 'Doctor of Physical Therapy and biomechanics researcher. David helps athletes recover from deep tissue strains, optimize joint mobility, and achieve pain-free lifting.',
    specialties: ['Postural Restoration', 'Spine & Joint Health', 'Fascial Release', 'Prehab & Active Recovery'],
    experience: '9 Years Exp.',
    rating: 4.9,
    reviewCount: 96,
    activeClients: 34,
    image: HOTLINK_IMAGES.davidChen,
    hourlyRate: 2800,
    category: 'Mobility & Rehab',
    availability: ['Mon 09:00 AM - 05:00 PM', 'Tue 01:00 PM - 07:00 PM', 'Thu 09:00 AM - 04:00 PM', 'Sat 10:00 AM - 02:00 PM']
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Elite Bodybuilding & Nutrition Master',
    bio: 'IFBB Pro athlete and certified sports nutritionist. Elena creates laser-targeted progressive overload protocols and precision nutrient timing plans.',
    specialties: ['Contest Prep & Posing', 'Targeted Muscle Isolation', 'Macro Periodization', 'Body Recomposition'],
    experience: '12 Years Exp.',
    rating: 5.0,
    reviewCount: 215,
    activeClients: 55,
    image: HOTLINK_IMAGES.elenaRostova,
    hourlyRate: 3000,
    category: 'Bodybuilding',
    availability: ['Mon 06:00 AM - 02:00 PM', 'Wed 06:00 AM - 02:00 PM', 'Thu 11:00 AM - 06:00 PM', 'Sun 09:00 AM - 01:00 PM']
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Ideal for independent gyms & solo boutique studios.',
    monthlyPrice: 3999,
    annualPrice: 3199,
    features: [
      'Up to 150 Active Members',
      'QR Code & Barcode Mobile Check-in',
      'Automated Billing & Digital Invoicing',
      'Basic Trainer Schedule Management',
      'Member Portal with Session Booking',
      'Email Support (24h turnaround)'
    ],
    limitations: [
      'No AI Predictive Churn Analysis',
      'No Multi-facility Synchronization',
      'Standard Payment Processing Rate (2.0% + ₹15)'
    ],
    buttonText: 'Start with Basic'
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'The battle-tested standard for high-performance fitness facilities.',
    monthlyPrice: 9999,
    annualPrice: 7999,
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Up to 1,000 Active Members',
      'Predictive AI Member Retention & Churn Engine',
      'Automated SMS & Push Win-Back Workflows',
      'RFID & Turnstile Biometric Gate Integration',
      'Full Trainer Commission & Split Accounting',
      'Custom Branded Member iOS / Android App',
      'Failed Payment Auto-Recovery (Recovers ~82%)',
      'Priority 24/7 Phone & Slack Support'
    ],
    buttonText: 'Claim 14-Day Free Trial'
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Maximum power for multi-location gym networks & franchises.',
    monthlyPrice: 24999,
    annualPrice: 19999,
    badge: 'ENTERPRISE READY',
    features: [
      'Unlimited Active Members & Locations',
      'Multi-Gym Centralized Command Center',
      'Deep AI Capacity & Revenue Forecasting',
      'Custom ERP & Salesforce / Zapier Webhooks',
      'Dedicated Customer Success Architect',
      'Zero Payment Gateway Surcharges',
      'Tailored On-Premises Hardware Configuration',
      'Custom SLA 99.99% Uptime Guarantee'
    ],
    buttonText: 'Talk to Enterprise Team'
  }
];

export const MEMBERS_DATA: Member[] = [
  {
    id: 'MEM-8801',
    name: 'Jackson Reed',
    email: 'j.reed@velocity.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    plan: 'Elite',
    status: 'Checked In',
    joinDate: '2023-11-14',
    lastVisit: 'Today, 08:14 AM',
    visitsThisMonth: 18,
    assignedTrainer: 'Marcus Vance',
    attendanceRiskScore: 4
  },
  {
    id: 'MEM-8802',
    name: 'Sophia Laurent',
    email: 'sophia.l@aurahealth.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    plan: 'Premium',
    status: 'Active',
    joinDate: '2024-01-20',
    lastVisit: 'Yesterday, 06:45 PM',
    visitsThisMonth: 14,
    assignedTrainer: 'Sarah Jenkins',
    attendanceRiskScore: 12
  },
  {
    id: 'MEM-8803',
    name: 'Derrick Miller',
    email: 'dmiller.tech@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    plan: 'Premium',
    status: 'At Risk',
    joinDate: '2023-08-05',
    lastVisit: '19 days ago',
    visitsThisMonth: 1,
    assignedTrainer: 'Elena Rostova',
    attendanceRiskScore: 88
  },
  {
    id: 'MEM-8804',
    name: 'Amara Patel',
    email: 'amara.patel@designhub.co',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    plan: 'Elite',
    status: 'Checked In',
    joinDate: '2023-04-12',
    lastVisit: 'Today, 09:30 AM',
    visitsThisMonth: 22,
    assignedTrainer: 'David Chen',
    attendanceRiskScore: 2
  },
  {
    id: 'MEM-8805',
    name: 'Lucas Thorne',
    email: 'lthorne99@outlook.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    plan: 'Basic',
    status: 'Overdue',
    joinDate: '2024-02-01',
    lastVisit: '12 days ago',
    visitsThisMonth: 3,
    attendanceRiskScore: 65
  },
  {
    id: 'MEM-8806',
    name: 'Chloe Tremblay',
    email: 'chloe.tremblay@aerocorp.fr',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    plan: 'Premium',
    status: 'Active',
    joinDate: '2023-10-09',
    lastVisit: 'Today, 07:10 AM',
    visitsThisMonth: 16,
    assignedTrainer: 'Marcus Vance',
    attendanceRiskScore: 8
  }
];

export const WORKOUT_CLASSES: WorkoutClass[] = [
  {
    id: 'CLS-101',
    title: 'Iron Forge: Heavy Barbell & Hypertrophy',
    trainer: 'Marcus Vance',
    trainerImage: HOTLINK_IMAGES.marcusVance,
    time: '07:00 AM - 08:15 AM',
    duration: '75 min',
    capacity: 20,
    enrolled: 18,
    category: 'Strength',
    room: 'Main Rig #1',
    intensity: 'Extreme'
  },
  {
    id: 'CLS-102',
    title: 'Metabolic Inferno: Kettlebell & Assault Bike',
    trainer: 'Sarah Jenkins',
    trainerImage: HOTLINK_IMAGES.sarahJenkins,
    time: '08:30 AM - 09:15 AM',
    duration: '45 min',
    capacity: 25,
    enrolled: 25,
    category: 'HIIT',
    room: 'Conditioning Arena',
    intensity: 'High'
  },
  {
    id: 'CLS-103',
    title: 'Spinal Decompression & Deep Fascial Rehab',
    trainer: 'David Chen',
    trainerImage: HOTLINK_IMAGES.davidChen,
    time: '10:00 AM - 11:00 AM',
    duration: '60 min',
    capacity: 15,
    enrolled: 11,
    category: 'Mobility',
    room: 'Recovery Studio B',
    intensity: 'Recovery'
  },
  {
    id: 'CLS-104',
    title: 'Posing, Isolation & Shoulder Sculpting',
    trainer: 'Elena Rostova',
    trainerImage: HOTLINK_IMAGES.elenaRostova,
    time: '05:30 PM - 06:45 PM',
    duration: '75 min',
    capacity: 18,
    enrolled: 16,
    category: 'Bodybuilding',
    room: 'Free Weight Bay',
    intensity: 'High'
  }
];

export const ACTIVITY_LOGS: ActivityItem[] = [
  {
    id: 'ACT-01',
    memberName: 'Amara Patel',
    memberAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    action: 'Check-in',
    details: 'Scanned RFID Gate #2 (Main Locker)',
    time: '2 mins ago',
    status: 'success'
  },
  {
    id: 'ACT-02',
    memberName: 'Derrick Miller',
    memberAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    action: 'Failed Billing',
    details: 'Visa •••• 4092 expired - automated retry queued',
    time: '14 mins ago',
    status: 'alert'
  },
  {
    id: 'ACT-03',
    memberName: 'Sophia Laurent',
    memberAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    action: 'Class Booked',
    details: 'Metabolic Inferno with Sarah Jenkins',
    time: '28 mins ago',
    status: 'info'
  },
  {
    id: 'ACT-04',
    memberName: 'Lucas Thorne',
    memberAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    action: 'Plan Upgrade',
    details: 'Upgraded from Basic (₹3,999) to Premium (₹9,999)',
    time: '1 hour ago',
    status: 'success'
  },
  {
    id: 'ACT-05',
    memberName: 'Jackson Reed',
    memberAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    action: 'Check-in',
    details: 'Biometric Turnstile Entry (HQ Gym)',
    time: '2 hours ago',
    status: 'success'
  }
];

export const AI_INSIGHTS: AIInsight[] = [
  {
    id: 'INS-01',
    type: 'churn_alert',
    title: 'High Churn Risk: 14 Members Dormant',
    description: '14 high-value members haven’t logged a check-in for 18+ days. Past data indicates an 89% cancellation probability within 10 days without intervention.',
    metric: '14 Members (₹1,75,000 MRR at risk)',
    severity: 'high',
    recommendedAction: 'Dispatch personalized SMS incentive offering a free 1-on-1 diagnostic with Marcus Vance.',
    actionLabel: 'Launch AI Retention Campaign'
  },
  {
    id: 'INS-02',
    type: 'capacity_peak',
    title: 'Peak Surge Forecast: 06:15 PM Today',
    description: 'Facility capacity predicted to hit 94% between 5:45 PM and 7:15 PM. Recommend deploying backup squat rack queue via mobile notifications.',
    metric: '94% Floor Capacity Projected',
    severity: 'medium',
    recommendedAction: 'Enable queue dispatch for free weight bay and open auxiliary locker suite.',
    actionLabel: 'Broadcast Peak Notice'
  },
  {
    id: 'INS-03',
    type: 'revenue_opportunity',
    title: 'Personal Training Conversion Surge',
    description: '38 members logged 15+ workouts this month with high consistency. They match our ideal conversion profile for private coaching packages.',
    metric: '+₹3,90,000 Potential Bookings',
    severity: 'positive',
    recommendedAction: 'Push customized coach match cards to member app feed.',
    actionLabel: 'Send Coach Match Invites'
  }
];

export const REVENUE_TREND = [
  { day: 'Mon', revenue: 315000, checkIns: 590, occupancy: 64 },
  { day: 'Tue', revenue: 345000, checkIns: 640, occupancy: 72 },
  { day: 'Wed', revenue: 410000, checkIns: 710, occupancy: 85 },
  { day: 'Thu', revenue: 380000, checkIns: 670, occupancy: 78 },
  { day: 'Fri', revenue: 435000, checkIns: 760, occupancy: 91 },
  { day: 'Sat', revenue: 510000, checkIns: 840, occupancy: 96 },
  { day: 'Sun', revenue: 365000, checkIns: 620, occupancy: 70 }
];

export const FAQS_DATA = [
  {
    q: 'Can I integrate FitForge with our existing RFID turnstiles & smart locks?',
    a: 'Yes! FitForge features native API connectors for all major commercial turnstiles, biometric fingerprint readers, and RFID/NFC gate controllers (including HID, Kisi, Dormakaba, and custom relays).'
  },
  {
    q: 'How does the Predictive AI Churn Engine actually work?',
    a: 'Our proprietary machine learning model analyzes multi-vector member behavior: check-in frequency decline, time-of-day shifts, booking cancellations, and app engagement drops. It identifies churn patterns 21 days before members actively cancel, allowing automated win-back workflows.'
  },
  {
    q: 'Can members book classes and view trainer schedules on their phones?',
    a: 'Yes. Every tier includes access to our responsive member web & mobile portal, where athletes can check live facility capacity, reserve barbell rigs, schedule 1-on-1 PT sessions, and track workout metrics.'
  },
  {
    q: 'What happens if a member payment or card declines?',
    a: 'FitForge utilizes smart dunning and auto-retry sequences that test optimal bank routing windows. Our smart auto-recovery system successfully recovers 82% of failed subscription charges without gym staff having to make uncomfortable phone calls.'
  },
  {
    q: 'Can we migrate our member roster and payment tokens from Mindbody, PushPress, or Wodify?',
    a: 'Absolutely. Our migration concierge imports all member profiles, historical attendance, active waivers, and PCI-compliant credit card tokens with zero downtime.'
  }
];
