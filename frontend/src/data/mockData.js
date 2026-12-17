/**
 * Clearly separated sample/preview datasets used for Phase 1 frontend UI.
 * In Phase 2+, these datasets will be replaced by Spring Boot + MySQL REST APIs,
 * OpenStreetMap/OSRM route services, FCM notifications, and Raksha AI LLM endpoints.
 */

export const SAMPLE_USER = {
  id: 'usr-preview-01',
  fullName: 'Ananya Sharma',
  email: 'ananya.sharma@example.edu',
  phone: '+91 98765 43210',
  role: 'Student & Resident',
  campus: 'Northbridge Institute of Technology',
  hostelBlock: 'Kaveri Hostel, Block B',
  emergencyNote: 'Allergic to penicillin. Prefer silent alert dispatch first.',
};

export const MODULES_META = [
  {
    id: 'raksha-ai',
    name: 'Raksha AI',
    shortDesc: 'Your intelligent personal safety companion.',
    detail: 'Preventive safety guidance, calm checklists, and post-incident report summaries—always separated from critical SOS.',
    path: '/raksha-ai',
    accent: 'lavender',
    badge: 'Personal Companion',
  },
  {
    id: 'silentshield',
    name: 'SilentShield',
    shortDesc: 'Quick emergency assistance when you need it.',
    detail: 'Deterministic one-tap or discreet SOS activation with explicit consent-based location sharing.',
    path: '/silentshield',
    accent: 'rose',
    badge: 'Immediate Response',
  },
  {
    id: 'saferoute',
    name: 'SafeRoute',
    shortDesc: 'Explore routes with useful safety information.',
    detail: 'OpenStreetMap corridors enriched with nearby hospitals, police posts, transit hubs, and lighting cues.',
    path: '/saferoute',
    accent: 'peach',
    badge: 'Mindful Navigation',
  },
  {
    id: 'guardians',
    name: 'Guardian Circle',
    shortDesc: 'Stay connected with people you trust.',
    detail: 'Priority-tiered contacts with consent-gated live location sessions, acknowledgements, and escalation.',
    path: '/guardians',
    accent: 'plum',
    badge: 'Trusted Network',
  },
  {
    id: 'campus',
    name: 'CampusRakshak',
    shortDesc: 'A safer and more connected campus environment.',
    detail: 'Hostel and campus zone visibility, escort schedules, verified helplines, and issue tracking.',
    path: '/campus',
    accent: 'cream',
    badge: 'Campus & Hostel',
  },
  {
    id: 'safesense',
    name: 'SafeSense',
    shortDesc: 'Community-powered safety awareness.',
    detail: 'Anonymized community incident observations, trend distributions, and neighborhood heatmaps.',
    path: '/safesense',
    accent: 'violet',
    badge: 'Community Care',
  },
];

export const SAMPLE_GUARDIANS = [
  {
    id: 'grd-1',
    name: 'Meera Sharma',
    relation: 'Mother',
    phone: '+91 98111 22334',
    email: 'meera.sharma@example.com',
    priority: 1,
    fcmReady: true,
    locationAccess: true,
    lastAckStatus: 'Acknowledged 2 days ago (Drill)',
  },
  {
    id: 'grd-2',
    name: 'Riya Verma',
    relation: 'Hostel Roommate',
    phone: '+91 98222 44556',
    email: 'riya.verma@example.edu',
    priority: 2,
    fcmReady: true,
    locationAccess: true,
    lastAckStatus: 'Online & reachable',
  },
  {
    id: 'grd-3',
    name: 'Dr. Kavita Rao',
    relation: 'Hostel Warden',
    phone: '+91 98333 66778',
    email: 'warden.kaveri@example.edu',
    priority: 3,
    fcmReady: false,
    locationAccess: false,
    lastAckStatus: 'Escalation Tier 2 (SMS/Call)',
  },
];

export const SAMPLE_LOCATION_FALLBACK = {
  lat: 28.6139,
  lng: 77.209,
  label: 'Connaught Place / Central Transit Corridor (Sample Preview)',
  accuracyMeters: 28,
  source: 'sample',
};

export const SAMPLE_ALERTS = [
  {
    id: 'alt-104',
    type: 'SilentShield Drill',
    status: 'RESOLVED',
    timestamp: '15 Dec 2026, 09:40 PM',
    locationNote: 'Shared with Primary Guardians (Consent Active)',
    acknowledgedBy: 'Meera Sharma, Riya Verma',
    escalated: false,
  },
  {
    id: 'alt-103',
    type: 'Late Transit Check-In',
    status: 'ACKNOWLEDGED',
    timestamp: '11 Dec 2026, 10:15 PM',
    locationNote: 'Auto-expired after 30 minutes',
    acknowledgedBy: 'Riya Verma',
    escalated: false,
  },
  {
    id: 'alt-102',
    type: 'Campus Escort Request',
    status: 'RESOLVED',
    timestamp: '04 Dec 2026, 08:50 PM',
    locationNote: 'Main Academic Gate -> Kaveri Hostel',
    acknowledgedBy: 'Campus Security Desk',
    escalated: false,
  },
];

export const SAMPLE_INFRASTRUCTURE = [
  {
    id: 'inf-1',
    name: 'Central Women Help Desk & Police Post',
    category: 'Police Station',
    lat: 28.6289,
    lng: 77.2155,
    hours: '24/7 Open',
    distance: '420 m from route',
  },
  {
    id: 'inf-2',
    name: 'Metro Line Interchange Security Hub',
    category: 'Transit Hub',
    lat: 28.6328,
    lng: 77.2197,
    hours: '05:30 AM – 11:30 PM',
    distance: '180 m from route',
  },
  {
    id: 'inf-3',
    name: 'City Care Emergency Hospital',
    category: 'Hospital',
    lat: 28.6215,
    lng: 77.2248,
    hours: '24/7 Emergency',
    distance: '310 m from route',
  },
  {
    id: 'inf-4',
    name: 'Northbridge Campus Main Gate Booth',
    category: 'Campus Security',
    lat: 28.6168,
    lng: 77.2122,
    hours: '24/7 Guarded',
    distance: '95 m from route',
  },
];

export const SAMPLE_ROUTES = [
  {
    id: 'route-well-lit',
    name: 'Corridor A — Well-Lit Main Avenue',
    duration: '14 mins',
    distance: '1.3 km',
    lighting: 'High street-light coverage',
    infraCount: 4,
    recentReports: 1,
    color: '#06b6d4',
    summary: 'Passes 24/7 Metro Security Hub, Police Post, and City Care Hospital.',
    coordinates: [
      [28.6342, 77.2195],
      [28.6308, 77.2182],
      [28.6264, 77.2165],
      [28.6216, 77.2145],
      [28.6165, 77.2118],
    ],
  },
  {
    id: 'route-campus-link',
    name: 'Corridor B — Market & Campus Link',
    duration: '16 mins',
    distance: '1.5 km',
    lighting: 'Moderate-High commercial frontage',
    infraCount: 3,
    recentReports: 2,
    color: '#7c3aed',
    summary: 'Higher pedestrian presence until 10:30 PM with direct access to City Care Hospital.',
    coordinates: [
      [28.6342, 77.2195],
      [28.6315, 77.2228],
      [28.6254, 77.2242],
      [28.6202, 77.2208],
      [28.6165, 77.2118],
    ],
  },
  {
    id: 'route-shortcut',
    name: 'Corridor C — Direct Inner Lane',
    duration: '11 mins',
    distance: '1.0 km',
    lighting: 'Low lighting reported after 9 PM',
    infraCount: 1,
    recentReports: 5,
    color: '#64748b',
    summary: 'Shortest distance, but fewer active public facilities and higher dark-zone reports.',
    coordinates: [
      [28.6342, 77.2195],
      [28.6288, 77.2134],
      [28.6225, 77.2102],
      [28.6165, 77.2118],
    ],
  },
];

export const SAMPLE_CAMPUS_ZONES = [
  { id: 'cz-1', name: 'Main Academic Gate & Plaza', status: 'Patrolled 24/7', lights: 'Operational', activeGuards: 4 },
  { id: 'cz-2', name: 'Kaveri & Yamuna Hostel Walk', status: 'Escort Active (8 PM – 6 AM)', lights: 'Operational', activeGuards: 3 },
  { id: 'cz-3', name: 'Central Library Rear Pathway', status: 'Caution — Lighting Repair', lights: 'Partial', activeGuards: 1 },
  { id: 'cz-4', name: 'Sports Complex & Bus Bay', status: 'CCTV + Emergency Pole', lights: 'Operational', activeGuards: 2 },
];

export const SAMPLE_CAMPUS_INCIDENTS = [
  {
    id: 'cmp-201',
    title: 'Two streetlamps flickering near Library Rear Pathway',
    category: 'Infrastructure / Lighting',
    zone: 'Central Library Rear Pathway',
    status: 'IN_PROGRESS',
    reportedAt: '17 Dec 2026, 06:45 PM',
    severity: 'Medium',
  },
  {
    id: 'cmp-202',
    title: 'Unauthorized vehicle parked near Kaveri Hostel entry',
    category: 'Access Control',
    zone: 'Kaveri & Yamuna Hostel Walk',
    status: 'RESOLVED',
    reportedAt: '16 Dec 2026, 09:10 PM',
    severity: 'High',
  },
  {
    id: 'cmp-203',
    title: 'Emergency help-pole audio test completed',
    category: 'Routine Audit',
    zone: 'Sports Complex & Bus Bay',
    status: 'VERIFIED',
    reportedAt: '15 Dec 2026, 04:00 PM',
    severity: 'Low',
  },
];

export const SAMPLE_CAMPUS_RESOURCES = [
  { name: 'Campus 24/7 Security Control Room', contact: 'Ext. 100 / +91 11 2659 7100', availability: '24/7 Immediate Dispatch' },
  { name: 'Kaveri Hostel Warden Desk', contact: '+91 98333 66778', availability: 'On-site 24/7' },
  { name: 'Campus Medical & Counseling Unit', contact: 'Ext. 204 / +91 11 2659 7204', availability: '24/7 Nurse + On-call Doctor' },
  { name: 'Internal Complaints Committee (ICC)', contact: 'icc-support@example.edu', availability: 'Confidential Intake' },
  { name: 'National Women Helpline (India)', contact: '1091 / 112', availability: '24/7 Emergency' },
];

export const SAMPLE_SAFESENSE_REPORTS = [
  {
    id: 'ss-1',
    category: 'Poor Street Lighting',
    area: 'Inner Lane North',
    timeWindow: 'After 8:30 PM',
    severity: 'Medium',
    lat: 28.6275,
    lng: 77.2135,
    intensity: 0.75,
    note: 'Multiple streetlamps out for ~150m stretch.',
    createdAt: '2 hours ago',
  },
  {
    id: 'ss-2',
    category: 'Verbal Harassment',
    area: 'Transit Stop West',
    timeWindow: '07:00 PM – 09:00 PM',
    severity: 'High',
    lat: 28.6312,
    lng: 77.2178,
    intensity: 0.9,
    note: 'Reported near unguarded kiosk; commuters advised to use main gate exit.',
    createdAt: 'Yesterday',
  },
  {
    id: 'ss-3',
    category: 'Isolated Stretch',
    area: 'Old Park Boundary',
    timeWindow: '09:30 PM – 11:00 PM',
    severity: 'Medium',
    lat: 28.6221,
    lng: 77.2104,
    intensity: 0.65,
    note: 'Low footfall late evening; alternate lit avenue available.',
    createdAt: '3 days ago',
  },
  {
    id: 'ss-4',
    category: 'Unsafe Driving / Stalking',
    area: 'South Ring Crossing',
    timeWindow: '08:00 PM – 10:00 PM',
    severity: 'High',
    lat: 28.6188,
    lng: 77.2215,
    intensity: 0.85,
    note: 'Reported to traffic patrol; CCTV requested.',
    createdAt: '5 days ago',
  },
];

export const SAMPLE_SAFESENSE_TRENDS = [
  { label: 'Poor Street Lighting', count: 42, percentage: 38, change: '-12% this month' },
  { label: 'Isolated / Low Footfall', count: 31, percentage: 28, change: '-5% this month' },
  { label: 'Verbal Harassment', count: 22, percentage: 20, change: '-9% this month' },
  { label: 'Transit / Waiting Area', count: 15, percentage: 14, change: '+4% this month' },
];

export const SAMPLE_AI_PRESETS = [
  {
    id: 'preset-walk',
    title: 'Walking alone after 9 PM',
    prompt: 'What practical precautions should I take when walking 10 minutes from the metro station to my hostel tonight?',
    response:
      '1. Stick to well-lit primary roads with active shops or transit booths rather than shortcuts.\n2. Enable consent-based location sharing with 1–2 primary guardians in Guardian Circle with a 20-minute auto-expiry.\n3. Keep SilentShield accessible so you can trigger an SOS deterministically without unlocking complex menus.\n4. Note the nearest 24/7 points along the corridor (police post, hospital, or campus gate) before starting.',
  },
  {
    id: 'preset-cab',
    title: 'Late-night cab safety checklist',
    prompt: 'Give me a concise late-night cab verification checklist.',
    response:
      '1. Verify license plate, driver name, and photo before entering.\n2. Check child-lock status on the rear door and keep windows slightly vented if comfortable.\n3. Share your live trip link or enable Guardian Circle session sharing.\n4. Avoid sharing personal hostel/drop details aloud on phone calls during the ride.',
  },
  {
    id: 'preset-summary',
    title: 'Generate sample incident summary',
    prompt: 'Draft a structured post-incident summary for campus security from a late evening harassment report near the West Transit Gate.',
    response:
      'Structured Summary (Preview):\n• Category: Verbal Harassment / Commuter Safety\n• Approximate Time: 08:15 PM – 08:30 PM\n• Location Area: West Transit Gate Exit (20m north of kiosk)\n• Immediate Action Taken: Reporter moved into lit metro concourse and notified Guardian Circle.\n• Suggested Follow-up: Increase evening patrol visibility and inspect kiosk lighting.',
  },
];
