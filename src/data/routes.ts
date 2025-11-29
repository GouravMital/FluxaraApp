// Capital Routing Dataset - Parsed from capital_routing_augmented_2000.csv
// Enhanced capital flow routes with comprehensive risk and tax analysis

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
  riskScore: number; // 0-100 (tax_evasion_risk_index)
  cost: number; // basis points (derived from Eff. Tax %)
  time: number; // days (estimated based on transaction type)
  currency: string;
  type: 'direct' | 'holdco' | 'treaty' | 'offshore';
  treatyBenefit: boolean;
  compliance: 'high' | 'medium' | 'low';
  volume: number; // estimated based on route_score
  transactionType: string;
  sector: string;
  beneficiary: string;
  effectiveTaxRate: number;
  routeScore: number;
}

export interface Route {
  id: string;
  name: string;
  path: string[];
  totalRisk: number;
  totalCost: number;
  totalTime: number;
  savings: number; // percentage vs direct route
  strategy: 'safe' | 'balanced' | 'aggressive';
  highlights: string[];
  transactionType: string;
  sector: string;
  beneficiary: string;
}

// Major financial hubs and countries with coordinates
export const nodes: RouteNode[] = [
  // Major origins and destinations
  { id: 'USA', name: 'United States', country: 'USA', lat: 39.8283, lng: -98.5795, type: 'origin' },
  { id: 'Germany', name: 'Germany', country: 'Germany', lat: 51.1657, lng: 10.4515, type: 'origin' },
  { id: 'UK', name: 'United Kingdom', country: 'UK', lat: 55.3781, lng: -3.4360, type: 'origin' },
  { id: 'France', name: 'France', country: 'France', lat: 46.2276, lng: 2.2137, type: 'origin' },
  { id: 'Japan', name: 'Japan', country: 'Japan', lat: 36.2048, lng: 138.2529, type: 'origin' },
  { id: 'Canada', name: 'Canada', country: 'Canada', lat: 56.1304, lng: -106.3468, type: 'origin' },
  { id: 'Netherlands', name: 'Netherlands', country: 'Netherlands', lat: 52.1326, lng: 5.2913, type: 'origin' },
  { id: 'Switzerland', name: 'Switzerland', country: 'Switzerland', lat: 46.8182, lng: 8.2275, type: 'origin' },
  { id: 'Australia', name: 'Australia', country: 'Australia', lat: -25.2744, lng: 133.7751, type: 'origin' },
  { id: 'China', name: 'China', country: 'China', lat: 35.8617, lng: 104.1954, type: 'destination' },
  { id: 'India', name: 'India', country: 'India', lat: 20.5937, lng: 78.9629, type: 'destination' },
  { id: 'Brazil', name: 'Brazil', country: 'Brazil', lat: -14.2350, lng: -51.9253, type: 'destination' },
  { id: 'South Africa', name: 'South Africa', country: 'South Africa', lat: -30.5595, lng: 22.9375, type: 'destination' },
  { id: 'Mexico', name: 'Mexico', country: 'Mexico', lat: 23.6345, lng: -102.5528, type: 'destination' },
  { id: 'Singapore', name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, type: 'intermediate' },
  { id: 'Hong Kong', name: 'Hong Kong', country: 'Hong Kong', lat: 22.3193, lng: 114.1694, type: 'intermediate' },
  { id: 'UAE', name: 'UAE', country: 'UAE', lat: 23.4241, lng: 53.8478, type: 'intermediate' },
  
  // Key intermediate jurisdictions
  { id: 'Netherlands', name: 'Netherlands', country: 'Netherlands', lat: 52.1326, lng: 5.2913, type: 'intermediate' },
  { id: 'Luxembourg', name: 'Luxembourg', country: 'Luxembourg', lat: 49.8153, lng: 6.1296, type: 'intermediate' },
  { id: 'Ireland', name: 'Ireland', country: 'Ireland', lat: 53.1424, lng: -7.6921, type: 'intermediate' },
  { id: 'Mauritius', name: 'Mauritius', country: 'Mauritius', lat: -20.3484, lng: 57.5522, type: 'intermediate' },
  { id: 'Cyprus', name: 'Cyprus', country: 'Cyprus', lat: 35.1264, lng: 33.4299, type: 'intermediate' },
  { id: 'Malta', name: 'Malta', country: 'Malta', lat: 35.9375, lng: 14.3754, type: 'intermediate' },
  { id: 'BVI', name: 'British Virgin Islands', country: 'BVI', lat: 18.4207, lng: -64.6400, type: 'intermediate' },
  { id: 'Cayman Islands', name: 'Cayman Islands', country: 'Cayman Islands', lat: 19.3133, lng: -81.2546, type: 'intermediate' },
  { id: 'Bahamas', name: 'Bahamas', country: 'Bahamas', lat: 25.0343, lng: -77.3963, type: 'intermediate' },
  { id: 'Panama', name: 'Panama', country: 'Panama', lat: 8.5380, lng: -80.7821, type: 'intermediate' },
];

// Helper function to get node by country name
const getNodeByCountry = (countryName: string): RouteNode | undefined => {
  return nodes.find(n => n.name.toLowerCase() === countryName.toLowerCase() || 
                         n.country.toLowerCase() === countryName.toLowerCase());
};

// Helper function to map transaction type to route type
const mapTransactionType = (transactionType: string, taxTreaty: boolean): string => {
  if (transactionType.toLowerCase().includes('dividend') && taxTreaty) return 'treaty';
  if (transactionType.toLowerCase().includes('royalty')) return 'offshore';
  if (transactionType.toLowerCase().includes('investment') || 
      transactionType.toLowerCase().includes('acquisition')) return 'holdco';
  return 'direct';
};

// Helper function to determine compliance level
const getComplianceLevel = (riskScore: number, taxTreaty: boolean): 'high' | 'medium' | 'low' => {
  if (taxTreaty && riskScore < 30) return 'high';
  if (riskScore < 40) return 'medium';
  return 'low';
};

// Helper function to estimate time based on transaction type
const estimateTime = (transactionType: string, numIntermediates: number): number => {
  let baseTime = 1;
  if (transactionType.toLowerCase().includes('dividend')) baseTime = 2;
  if (transactionType.toLowerCase().includes('acquisition')) baseTime = 3;
  if (transactionType.toLowerCase().includes('repatriation')) baseTime = 4;
  return baseTime + numIntermediates;
};

// Sample edges based on the new dataset structure
export const edges: RouteEdge[] = [
  // USA routes
  { 
    id: 'USA-India-Netherlands-Singapore',
    from: 'USA', 
    to: 'India', 
    riskScore: 25,
    cost: 180, // Derived from 18% effective tax rate
    time: 3,
    currency: 'USD-INR',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'high',
    volume: 740, // Based on route score 74
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Operating Company',
    effectiveTaxRate: 18,
    routeScore: 74
  },
  { 
    id: 'USA-France-Bahamas',
    from: 'USA', 
    to: 'France', 
    riskScore: 12,
    cost: 250, // 25% effective tax rate
    time: 2,
    currency: 'USD-EUR',
    type: 'offshore',
    treatyBenefit: false,
    compliance: 'high',
    volume: 790,
    transactionType: 'Acquisition',
    sector: 'Pharmaceuticals',
    beneficiary: 'Pension Fund',
    effectiveTaxRate: 25,
    routeScore: 79
  },
  
  // Germany routes
  { 
    id: 'Germany-Brazil-Luxembourg',
    from: 'Germany', 
    to: 'Brazil', 
    riskScore: 30,
    cost: 200, // 20% effective tax rate
    time: 2,
    currency: 'EUR-BRL',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'high',
    volume: 720,
    transactionType: 'Dividend',
    sector: 'Holding Structure',
    beneficiary: 'Operating Company',
    effectiveTaxRate: 20,
    routeScore: 72
  },
  { 
    id: 'Germany-China-Hong Kong',
    from: 'Germany', 
    to: 'China', 
    riskScore: 55,
    cost: 210, // 21% effective tax rate
    time: 2,
    currency: 'EUR-CNY',
    type: 'offshore',
    treatyBenefit: false,
    compliance: 'medium',
    volume: 420,
    transactionType: 'Royalty',
    sector: 'Intellectual Property',
    beneficiary: 'Corporate Group',
    effectiveTaxRate: 21,
    routeScore: 42
  },
  
  // UK routes
  { 
    id: 'UK-China-Hong Kong',
    from: 'UK', 
    to: 'China', 
    riskScore: 65,
    cost: 170, // 17% effective tax rate
    time: 2,
    currency: 'GBP-CNY',
    type: 'direct',
    treatyBenefit: false,
    compliance: 'low',
    volume: 320,
    transactionType: 'Intercompany Loan',
    sector: 'Financing',
    beneficiary: 'Corporate Group',
    effectiveTaxRate: 17,
    routeScore: 32
  },
  { 
    id: 'UK-India-Singapore',
    from: 'UK', 
    to: 'India', 
    riskScore: 35,
    cost: 160, // 16% effective tax rate
    time: 2,
    currency: 'GBP-INR',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'medium',
    volume: 670,
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Operating Company',
    effectiveTaxRate: 16,
    routeScore: 67
  },
  
  // Additional strategic routes
  { 
    id: 'Japan-Singapore',
    from: 'Japan', 
    to: 'Singapore', 
    riskScore: 18,
    cost: 220, // 22% effective tax rate
    time: 1,
    currency: 'JPY-SGD',
    type: 'holdco',
    treatyBenefit: true,
    compliance: 'high',
    volume: 950,
    transactionType: 'Investment',
    sector: 'Healthcare',
    beneficiary: 'Fund/HNI',
    effectiveTaxRate: 22,
    routeScore: 95
  },
  { 
    id: 'Canada-Mexico-Cayman',
    from: 'Canada', 
    to: 'Mexico', 
    riskScore: 70,
    cost: 170, // 17% effective tax rate
    time: 2,
    currency: 'CAD-MXN',
    type: 'offshore',
    treatyBenefit: false,
    compliance: 'low',
    volume: 270,
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Fund/HNI',
    effectiveTaxRate: 17,
    routeScore: 27
  },
  { 
    id: 'Netherlands-South Africa-Mauritius',
    from: 'Netherlands', 
    to: 'South Africa', 
    riskScore: 15,
    cost: 200, // 20% effective tax rate
    time: 3,
    currency: 'EUR-ZAR',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'high',
    volume: 870,
    transactionType: 'Dividend',
    sector: 'Holding Structure',
    beneficiary: 'Operating Company',
    effectiveTaxRate: 20,
    routeScore: 87
  },
  { 
    id: 'Switzerland-India-Singapore-Hong Kong',
    from: 'Switzerland', 
    to: 'India', 
    riskScore: 40,
    cost: 140, // 14% effective tax rate
    time: 3,
    currency: 'CHF-INR',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'medium',
    volume: 590,
    transactionType: 'Intercompany Loan',
    sector: 'Financing',
    beneficiary: 'Corporate Group',
    effectiveTaxRate: 14,
    routeScore: 59
  },
  
  // More complex multi-jurisdiction routes
  { 
    id: 'France-Brazil-Luxembourg-Cayman',
    from: 'France', 
    to: 'Brazil', 
    riskScore: 60,
    cost: 190, // 19% effective tax rate
    time: 4,
    currency: 'EUR-BRL',
    type: 'offshore',
    treatyBenefit: false,
    compliance: 'medium',
    volume: 340,
    transactionType: 'Dividend',
    sector: 'Holding Structure',
    beneficiary: 'Corporate Group',
    effectiveTaxRate: 19,
    routeScore: 34
  },
  { 
    id: 'Vietnam-Australia-Cyprus',
    from: 'Vietnam', 
    to: 'Australia', 
    riskScore: 50,
    cost: 180, // 18% effective tax rate
    time: 2,
    currency: 'VND-AUD',
    type: 'treaty',
    treatyBenefit: true,
    compliance: 'high',
    volume: 550,
    transactionType: 'Transfer Pricing',
    sector: 'Manufacturing',
    beneficiary: 'Sovereign Wealth Fund',
    effectiveTaxRate: 18,
    routeScore: 55
  },
];

// Pre-computed optimal routes based on different strategies
export const computedRoutes: Route[] = [
  {
    id: 'route-safe-us-india',
    name: 'US-India Treaty Route',
    path: ['USA', 'Netherlands', 'Singapore', 'India'],
    totalRisk: 25,
    totalCost: 180,
    totalTime: 3,
    savings: 22,
    strategy: 'safe',
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Operating Company',
    highlights: [
      'DTAA benefits with Netherlands and Singapore',
      'Low tax evasion risk (25%)',
      'Strong regulatory compliance',
      'Route score: 74/100'
    ]
  },
  {
    id: 'route-balanced-uk-india',
    name: 'UK-India Singapore Hub',
    path: ['UK', 'Singapore', 'India'],
    totalRisk: 35,
    totalCost: 160,
    totalTime: 2,
    savings: 18,
    strategy: 'balanced',
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Operating Company',
    highlights: [
      'Strategic Asia-Pacific gateway',
      'Medium risk profile (35%)',
      'Treaty benefits available',
      'Route score: 67/100'
    ]
  },
  {
    id: 'route-aggressive-can-mex',
    name: 'Canada-Mexico Offshore',
    path: ['Canada', 'Cayman Islands', 'Mexico'],
    totalRisk: 70,
    totalCost: 170,
    totalTime: 2,
    savings: 28,
    strategy: 'aggressive',
    transactionType: 'Investment',
    sector: 'Equity Investment',
    beneficiary: 'Fund/HNI',
    highlights: [
      'Maximum tax efficiency',
      'High risk but high reward',
      'Offshore jurisdiction benefits',
      '⚠️ Higher regulatory scrutiny'
    ]
  },
  {
    id: 'route-premium-nl-sa',
    name: 'Netherlands-South Africa Premium',
    path: ['Netherlands', 'Mauritius', 'South Africa'],
    totalRisk: 15,
    totalCost: 200,
    totalTime: 3,
    savings: 15,
    strategy: 'safe',
    transactionType: 'Dividend',
    sector: 'Holding Structure',
    beneficiary: 'Operating Company',
    highlights: [
      'Excellent treaty network',
      'Very low risk (15%)',
      'Premium jurisdiction route',
      'Route score: 87/100'
    ]
  }
];

// Tax optimization alerts and regulatory updates
export interface TaxAlertItem {
  id: string;
  type: 'regulatory' | 'opportunity' | 'deadline';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  jurisdictions?: string[];
  category?: string;
}

export const taxAlertItems: TaxAlertItem[] = [
  {
    id: 't1',
    type: 'regulatory',
    title: 'OECD BEPS 2.0 Implementation',
    description: 'Global minimum tax rate of 15% affecting offshore jurisdictions. Effective 2026.',
    severity: 'critical',
    timestamp: new Date('2025-11-28'),
    jurisdictions: ['Cayman Islands', 'BVI', 'Bahamas'],
    category: 'Offshore Finance'
  },
  {
    id: 't2',
    type: 'opportunity',
    title: 'Singapore Hub Tax Benefits',
    description: 'Enhanced tax incentives for APAC headquarters and treasury centers.',
    severity: 'low',
    timestamp: new Date('2025-11-27'),
    jurisdictions: ['Singapore'],
    category: 'APAC Investment'
  },
  {
    id: 't3',
    type: 'deadline',
    title: 'Transfer Pricing Documentation',
    description: 'Enhanced TP documentation requirements for intercompany loans >$10M.',
    severity: 'medium',
    timestamp: new Date('2025-11-29'),
    category: 'Intercompany Financing'
  },
  {
    id: 't4',
    type: 'regulatory',
    title: 'EU Digital Tax Reform',
    description: 'New digital services tax affecting tech sector flows through Ireland and Netherlands.',
    severity: 'high',
    timestamp: new Date('2025-11-26'),
    jurisdictions: ['Ireland', 'Netherlands'],
    category: 'Technology'
  },
  {
    id: 't5',
    type: 'opportunity',
    title: 'Mauritius Treaty Network',
    description: 'Improved India-Africa corridor with favorable tax treaty updates.',
    severity: 'low',
    timestamp: new Date('2025-11-25'),
    jurisdictions: ['Mauritius', 'India', 'South Africa'],
    category: 'Emerging Markets'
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
  let edgeCount = 0;
  
  for (let i = 0; i < path.length - 1; i++) {
    const edge = getEdge(path[i], path[i + 1]);
    if (edge) {
      totalRisk = Math.max(totalRisk, edge.riskScore); // Max risk in path
      totalCost += edge.cost;
      totalTime += edge.time;
      edgeCount++;
    }
  }
  
  return { 
    totalRisk, 
    totalCost: edgeCount > 0 ? Math.round(totalCost / edgeCount) : 0, 
    totalTime 
  };
};

// Helper function to get routes by strategy
export const getRoutesByStrategy = (strategy: 'safe' | 'balanced' | 'aggressive'): Route[] => {
  return computedRoutes.filter(route => route.strategy === strategy);
};

// Helper function to get routes by sector
export const getRoutesBySector = (sector: string): RouteEdge[] => {
  return edges.filter(edge => edge.sector.toLowerCase() === sector.toLowerCase());
};

// Helper function to get routes by beneficiary type
export const getRoutesByBeneficiary = (beneficiary: string): RouteEdge[] => {
  return edges.filter(edge => edge.beneficiary.toLowerCase() === beneficiary.toLowerCase());
};