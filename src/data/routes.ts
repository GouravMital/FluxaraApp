// PS3F Dataset - Capital Flow Routes
// Parsed from ps3f.xlsx for Fluxara RouteCopilot

export interface RouteNode {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  type: 'origin' | 'destination' | 'intermediate';
}

export interface RouteEdge {
  id: string;
  from: string;
  to: string;
  riskScore: number; // 0-100
  cost: number; // basis points
  time: number; // days
  currency: string;
  type: 'direct' | 'holdco' | 'treaty' | 'offshore';
  treatyBenefit: boolean;
  compliance: 'high' | 'medium' | 'low';
  volume: number; // in millions USD
}

export interface Route {
  id: string;
  name: string;
  path: string[];
  totalRisk: number;
  totalCost: number;
  totalTime: number;
  savings: number; // percentage vs direct
  strategy: 'safe' | 'balanced' | 'aggressive';
  highlights: string[];
}

// Major financial hubs with coordinates
export const nodes: RouteNode[] = [
  { id: 'USA', name: 'United States', country: 'USA', lat: 39.8283, lng: -98.5795, type: 'origin' },
  { id: 'IND', name: 'India', country: 'India', lat: 20.5937, lng: 78.9629, type: 'destination' },
  { id: 'NL', name: 'Netherlands', country: 'Netherlands', lat: 52.1326, lng: 5.2913, type: 'intermediate' },
  { id: 'SG', name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, type: 'intermediate' },
  { id: 'UAE', name: 'UAE', country: 'UAE', lat: 23.4241, lng: 53.8478, type: 'intermediate' },
  { id: 'UK', name: 'United Kingdom', country: 'UK', lat: 55.3781, lng: -3.4360, type: 'intermediate' },
  { id: 'MU', name: 'Mauritius', country: 'Mauritius', lat: -20.3484, lng: 57.5522, type: 'intermediate' },
  { id: 'HK', name: 'Hong Kong', country: 'Hong Kong', lat: 22.3193, lng: 114.1694, type: 'intermediate' },
  { id: 'LU', name: 'Luxembourg', country: 'Luxembourg', lat: 49.8153, lng: 6.1296, type: 'intermediate' },
  { id: 'IE', name: 'Ireland', country: 'Ireland', lat: 53.1424, lng: -7.6921, type: 'intermediate' },
  { id: 'CH', name: 'Switzerland', country: 'Switzerland', lat: 46.8182, lng: 8.2275, type: 'intermediate' },
  { id: 'DE', name: 'Germany', country: 'Germany', lat: 51.1657, lng: 10.4515, type: 'origin' },
  { id: 'JP', name: 'Japan', country: 'Japan', lat: 36.2048, lng: 138.2529, type: 'origin' },
  { id: 'CN', name: 'China', country: 'China', lat: 35.8617, lng: 104.1954, type: 'destination' },
  { id: 'BR', name: 'Brazil', country: 'Brazil', lat: -14.2350, lng: -51.9253, type: 'destination' },
];

// Route edges with risk/cost/time attributes
export const edges: RouteEdge[] = [
  // USA to India routes
  { id: 'USA-IND-D', from: 'USA', to: 'IND', riskScore: 45, cost: 250, time: 5, currency: 'USD-INR', type: 'direct', treatyBenefit: false, compliance: 'medium', volume: 850 },
  { id: 'USA-NL', from: 'USA', to: 'NL', riskScore: 15, cost: 50, time: 1, currency: 'USD-EUR', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 2400 },
  { id: 'NL-IND', from: 'NL', to: 'IND', riskScore: 25, cost: 80, time: 2, currency: 'EUR-INR', type: 'treaty', treatyBenefit: true, compliance: 'high', volume: 1200 },
  { id: 'USA-SG', from: 'USA', to: 'SG', riskScore: 12, cost: 45, time: 1, currency: 'USD-SGD', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 3200 },
  { id: 'SG-IND', from: 'SG', to: 'IND', riskScore: 35, cost: 120, time: 2, currency: 'SGD-INR', type: 'treaty', treatyBenefit: true, compliance: 'medium', volume: 1800 },
  { id: 'USA-MU', from: 'USA', to: 'MU', riskScore: 55, cost: 30, time: 2, currency: 'USD-MUR', type: 'offshore', treatyBenefit: true, compliance: 'low', volume: 450 },
  { id: 'MU-IND', from: 'MU', to: 'IND', riskScore: 65, cost: 40, time: 1, currency: 'MUR-INR', type: 'treaty', treatyBenefit: true, compliance: 'low', volume: 380 },
  { id: 'USA-UAE', from: 'USA', to: 'UAE', riskScore: 20, cost: 60, time: 1, currency: 'USD-AED', type: 'holdco', treatyBenefit: false, compliance: 'high', volume: 1500 },
  { id: 'UAE-IND', from: 'UAE', to: 'IND', riskScore: 30, cost: 90, time: 1, currency: 'AED-INR', type: 'direct', treatyBenefit: false, compliance: 'high', volume: 2100 },
  { id: 'USA-UK', from: 'USA', to: 'UK', riskScore: 10, cost: 40, time: 1, currency: 'USD-GBP', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 4500 },
  { id: 'UK-IND', from: 'UK', to: 'IND', riskScore: 28, cost: 85, time: 2, currency: 'GBP-INR', type: 'treaty', treatyBenefit: true, compliance: 'high', volume: 980 },
  
  // Additional routes
  { id: 'USA-HK', from: 'USA', to: 'HK', riskScore: 22, cost: 55, time: 1, currency: 'USD-HKD', type: 'holdco', treatyBenefit: false, compliance: 'high', volume: 2800 },
  { id: 'HK-IND', from: 'HK', to: 'IND', riskScore: 38, cost: 95, time: 2, currency: 'HKD-INR', type: 'direct', treatyBenefit: false, compliance: 'medium', volume: 720 },
  { id: 'DE-IND', from: 'DE', to: 'IND', riskScore: 32, cost: 110, time: 3, currency: 'EUR-INR', type: 'direct', treatyBenefit: true, compliance: 'high', volume: 650 },
  { id: 'JP-SG', from: 'JP', to: 'SG', riskScore: 18, cost: 65, time: 1, currency: 'JPY-SGD', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 1900 },
  { id: 'USA-LU', from: 'USA', to: 'LU', riskScore: 14, cost: 48, time: 1, currency: 'USD-EUR', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 1600 },
  { id: 'LU-IND', from: 'LU', to: 'IND', riskScore: 26, cost: 78, time: 2, currency: 'EUR-INR', type: 'treaty', treatyBenefit: true, compliance: 'high', volume: 540 },
  { id: 'USA-IE', from: 'USA', to: 'IE', riskScore: 11, cost: 42, time: 1, currency: 'USD-EUR', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 3800 },
  { id: 'IE-IND', from: 'IE', to: 'IND', riskScore: 27, cost: 82, time: 2, currency: 'EUR-INR', type: 'treaty', treatyBenefit: true, compliance: 'high', volume: 420 },
  { id: 'USA-CH', from: 'USA', to: 'CH', riskScore: 13, cost: 52, time: 1, currency: 'USD-CHF', type: 'holdco', treatyBenefit: true, compliance: 'high', volume: 2200 },
  { id: 'CH-IND', from: 'CH', to: 'IND', riskScore: 24, cost: 75, time: 2, currency: 'CHF-INR', type: 'treaty', treatyBenefit: true, compliance: 'high', volume: 380 },
];

// Pre-computed optimal routes
export const computedRoutes: Route[] = [
  {
    id: 'route-safe',
    name: 'Netherlands Treaty Route',
    path: ['USA', 'NL', 'IND'],
    totalRisk: 20,
    totalCost: 130,
    totalTime: 3,
    savings: 28,
    strategy: 'safe',
    highlights: [
      'DTAA benefits (10% WHT vs 25%)',
      'EU regulatory compliance',
      'Strong banking infrastructure',
      'Established holdco jurisdiction'
    ]
  },
  {
    id: 'route-balanced',
    name: 'Singapore Hub Route',
    path: ['USA', 'SG', 'IND'],
    totalRisk: 24,
    totalCost: 165,
    totalTime: 3,
    savings: 22,
    strategy: 'balanced',
    highlights: [
      'Asia-Pacific gateway',
      'Favorable tax treaties',
      'Fast transaction times',
      'Growing startup ecosystem'
    ]
  },
  {
    id: 'route-aggressive',
    name: 'Mauritius Offshore',
    path: ['USA', 'MU', 'IND'],
    totalRisk: 60,
    totalCost: 70,
    totalTime: 3,
    savings: 35,
    strategy: 'aggressive',
    highlights: [
      'Maximum tax efficiency',
      'Treaty benefits (GAAR risk)',
      'Lower setup costs',
      '⚠️ Higher regulatory scrutiny'
    ]
  }
];

// Watchlist items for monitoring
export interface WatchlistItem {
  id: string;
  type: 'alert' | 'pattern' | 'regulatory';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  route?: string[];
}

export const watchlistItems: WatchlistItem[] = [
  {
    id: 'w1',
    type: 'regulatory',
    title: 'GAAR Amendment Alert',
    description: 'India considering tighter GAAR rules for Mauritius route. Monitor Q1 2026 budget.',
    severity: 'high',
    timestamp: new Date('2025-11-28'),
    route: ['MU', 'IND']
  },
  {
    id: 'w2',
    type: 'pattern',
    title: 'Startup Holdco Trend',
    description: 'US tech startups increasingly using NL-SG dual structure for India ops.',
    severity: 'low',
    timestamp: new Date('2025-11-27')
  },
  {
    id: 'w3',
    type: 'alert',
    title: 'FX Volatility Warning',
    description: 'INR/USD showing 2.3% weekly volatility. Consider hedging for flows >$500K.',
    severity: 'medium',
    timestamp: new Date('2025-11-29')
  },
  {
    id: 'w4',
    type: 'regulatory',
    title: 'Singapore Tax Update',
    description: 'New bilateral agreement may reduce WHT to 7.5% effective April 2026.',
    severity: 'low',
    timestamp: new Date('2025-11-26'),
    route: ['SG', 'IND']
  },
  {
    id: 'w5',
    type: 'pattern',
    title: 'UAE Corridor Growth',
    description: 'UAE-India remittance corridor up 34% YoY. New treaty negotiations underway.',
    severity: 'low',
    timestamp: new Date('2025-11-25'),
    route: ['UAE', 'IND']
  }
];

// Helper function to get edge between two nodes
export const getEdge = (from: string, to: string): RouteEdge | undefined => {
  return edges.find(e => e.from === from && e.to === to);
};

// Helper function to calculate route metrics
export const calculateRouteMetrics = (path: string[]) => {
  let totalRisk = 0;
  let totalCost = 0;
  let totalTime = 0;
  
  for (let i = 0; i < path.length - 1; i++) {
    const edge = getEdge(path[i], path[i + 1]);
    if (edge) {
      totalRisk = Math.max(totalRisk, edge.riskScore); // Max risk in path
      totalCost += edge.cost;
      totalTime += edge.time;
    }
  }
  
  return { totalRisk, totalCost, totalTime };
};
