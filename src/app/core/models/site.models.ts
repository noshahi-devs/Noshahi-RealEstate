export interface Listing {
  id: number;
  title: string;
  city: string;
  area: string;
  type: 'House' | 'Plot' | 'Commercial' | 'Apartment';
  intent: 'Buy' | 'Rent';
  price: number;
  beds: number;
  baths: number;
  featured: boolean;
  verified: boolean;
  image: string;
  summary: string;
}

export interface Project {
  id: number;
  name: string;
  city: string;
  units: string;
  startingPrice: string;
  completion: string;
  image: string;
  blurb: string;
}

export interface CitySpotlight {
  name: string;
  region: string;
  averagePrice: string;
  image: string;
  summary: string;
}

export interface Insight {
  id: number;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
}

export interface Stat {
  value: string;
  label: string;
  detail: string;
}
