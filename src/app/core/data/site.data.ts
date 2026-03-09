import { CitySpotlight, Insight, Listing, Project, Stat } from '../models/site.models';

export const heroStats: Stat[] = [
  { value: '1,240+', label: 'Verified opportunities', detail: 'Residential, mixed-use, and investment inventory.' },
  { value: '18', label: 'Priority cities', detail: "Coverage focused on Pakistan's highest-intent corridors." },
  { value: '24h', label: 'Lead response target', detail: 'Designed for agent and buyer workflow follow-up.' }
];

export const featuredListings: Listing[] = [
  {
    id: 1,
    title: 'Canal-facing signature villa',
    city: 'Lahore',
    area: 'DHA Phase 6',
    type: 'House',
    intent: 'Buy',
    price: 52000000,
    beds: 5,
    baths: 6,
    featured: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    summary: 'A contemporary family residence with landscaped frontage, lounge depth, and a formal arrival sequence.'
  },
  {
    id: 2,
    title: 'Skyline rental penthouse',
    city: 'Karachi',
    area: 'Clifton Block 8',
    type: 'Apartment',
    intent: 'Rent',
    price: 450000,
    beds: 4,
    baths: 4,
    featured: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    summary: 'Top-floor living with sea-facing glass, concierge reception, and hospitality-grade finishes.'
  },
  {
    id: 3,
    title: 'Investor-ready corner plot',
    city: 'Rawalpindi',
    area: 'Bahria Town',
    type: 'Plot',
    intent: 'Buy',
    price: 23500000,
    beds: 0,
    baths: 0,
    featured: false,
    verified: true,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    summary: 'Strong frontage in an active delivery zone with clean access, utilities, and resale momentum.'
  },
  {
    id: 4,
    title: 'High-street retail address',
    city: 'Faisalabad',
    area: 'Susan Road',
    type: 'Commercial',
    intent: 'Buy',
    price: 18000000,
    beds: 0,
    baths: 1,
    featured: false,
    verified: true,
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    summary: 'A front-facing retail unit positioned for branded food, wellness, or finance tenants.'
  },
  {
    id: 5,
    title: 'Garden court family home',
    city: 'Multan',
    area: 'DHA',
    type: 'House',
    intent: 'Buy',
    price: 31000000,
    beds: 4,
    baths: 5,
    featured: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    summary: 'Warm-toned interiors and a shaded rear court built around long-stay family comfort.'
  },
  {
    id: 6,
    title: 'Executive rental residence',
    city: 'Islamabad',
    area: 'F-11',
    type: 'House',
    intent: 'Rent',
    price: 375000,
    beds: 4,
    baths: 4,
    featured: false,
    verified: true,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
    summary: 'Quiet diplomatic-sector access, modern cabinetry, and generous entertaining spaces.'
  }
];

export const curatedProjects: Project[] = [
  {
    id: 1,
    name: 'Marina Blue Karachi',
    city: 'Karachi',
    units: '850 premium units',
    startingPrice: 'From PKR 2.9 Crore',
    completion: 'Launching Q3 2026',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    blurb: 'A waterfront mixed-use address pairing branded residences, retail frontage, and club-level amenities.'
  },
  {
    id: 2,
    name: 'Noshahi Residencia',
    city: 'Lahore',
    units: '400 branded homes',
    startingPrice: 'From PKR 4.8 Crore',
    completion: 'Pre-launch reservations',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Low-density family living with boulevard entrances, pocket parks, and a private members pavilion.'
  },
  {
    id: 3,
    name: 'Central Heights',
    city: 'Faisalabad',
    units: '220 serviced apartments',
    startingPrice: 'From PKR 1.95 Crore',
    completion: 'Construction in progress',
    image: 'https://images.unsplash.com/photo-1462396881884-de2c07cb95ed?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Urban apartment inventory built for professionals, relocations, and yield-focused ownership.'
  }
];

export const citySpotlights: CitySpotlight[] = [
  {
    name: 'Lahore',
    region: 'Punjab growth anchor',
    averagePrice: 'Avg. premium buy-in PKR 3.6 Crore',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    summary: 'Demand led by secure gated sectors, high-end schools, and strong end-user absorption.'
  },
  {
    name: 'Karachi',
    region: 'Coastal commercial capital',
    averagePrice: 'Avg. luxury rental PKR 385k',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
    summary: 'High-rise residences and retail strips continue to attract income-oriented investors.'
  },
  {
    name: 'Islamabad',
    region: 'Policy and diplomatic hub',
    averagePrice: 'Avg. villa buy-in PKR 5.1 Crore',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=900&q=80',
    summary: 'Mature sectors offer low-noise living and resilient demand from executive households.'
  },
  {
    name: 'Rawalpindi',
    region: 'Twin-city spillover market',
    averagePrice: 'Avg. plot buy-in PKR 2.2 Crore',
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=900&q=80',
    summary: 'Fast-moving communities benefit from connectivity and mid-market purchase velocity.'
  },
  {
    name: 'Faisalabad',
    region: 'Industrial growth hub',
    averagePrice: 'Avg. commercial buy-in PKR 1.8 Crore',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    summary: 'Retail corridors and logistics-driven demand keep inventory absorption steady.'
  },
  {
    name: 'Multan',
    region: 'South Punjab gateway',
    averagePrice: 'Avg. family buy-in PKR 2.6 Crore',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=900&q=80',
    summary: 'Large homes, wide boulevards, and strong end-user preference in new sectors.'
  },
  {
    name: 'Gujranwala',
    region: 'Manufacturing corridor',
    averagePrice: 'Avg. plot buy-in PKR 1.9 Crore',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80',
    summary: 'Industrial growth attracts mixed-use demand across emerging gated communities.'
  },
  {
    name: 'Sialkot',
    region: 'Export engine market',
    averagePrice: 'Avg. villa buy-in PKR 2.1 Crore',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
    summary: 'Investor activity remains strong around commercial corridors and airport access.'
  },
  {
    name: 'Peshawar',
    region: 'Frontier capital',
    averagePrice: 'Avg. upscale buy-in PKR 2.4 Crore',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
    summary: 'Growing residential inventory with a focus on secure, planned communities.'
  },
  {
    name: 'Quetta',
    region: 'High-altitude trade hub',
    averagePrice: 'Avg. commercial buy-in PKR 1.6 Crore',
    image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
    summary: 'Commercial demand rises around transit routes and wholesale supply centers.'
  }
];

export const insights: Insight[] = [
  {
    id: 1,
    title: 'How premium buyers now evaluate trust before site visits',
    category: 'Buyer Signals',
    date: '2026-01-12',
    readTime: '5 min read',
    author: 'Team Noshahi',
    summary: 'The next-generation portal should prove verification, market position, and lead quality before asking for contact details.'
  },
  {
    id: 2,
    title: 'What a modern property dashboard should prioritize for agents',
    category: 'Product Strategy',
    date: '2026-01-21',
    readTime: '4 min read',
    author: 'Market Desk',
    summary: 'Agents need approval visibility, response workflows, and conversion signals more than static card KPIs.'
  },
  {
    id: 3,
    title: 'Why city discovery deserves its own experience, not a dropdown',
    category: 'UX Direction',
    date: '2026-02-05',
    readTime: '6 min read',
    author: 'Design Review',
    summary: 'Discovery is stronger when city identity, inventory mix, and price character are visible before filtering begins.'
  }
];

export const distinctCities = [
  'All cities',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Gujranwala',
  'Sialkot',
  'Peshawar',
  'Quetta'
];
export const propertyTypes = ['All types', 'House', 'Apartment', 'Plot', 'Commercial'];
