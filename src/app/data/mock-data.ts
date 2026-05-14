
export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: 'Karachi' | 'Lahore' | 'Islamabad';
  type: 'House' | 'Villa' | 'Apartment' | 'Commercial' | 'Plot';
  beds: number;
  baths: number;
  area: string;
  image: string;
  featured?: boolean;
  phase?: string;
  yearBuilt?: number;
  facing?: string;
}

export const PROPERTIES: Property[] = [
  { id: '1', title: 'Modern 1 Kanal Villa', price: 85000000, location: 'DHA Phase 6', city: 'Lahore', type: 'Villa', beds: 5, baths: 6, area: '500 Sq Yd', image: 'https://picsum.photos/seed/1/800/600', featured: true, phase: '6', yearBuilt: 2022, facing: 'East' },
  { id: '2', title: 'Luxury Penthouse', price: 45000000, location: 'Emaar Oceanfront', city: 'Karachi', type: 'Apartment', beds: 3, baths: 4, area: '3200 Sq Ft', image: 'https://picsum.photos/seed/2/800/600', featured: true, phase: '8', yearBuilt: 2023, facing: 'Sea View' },
  { id: '3', title: 'Corner Plot 10 Marla', price: 25000000, location: 'Bahria Town Phase 8', city: 'Islamabad', type: 'Plot', beds: 0, baths: 0, area: '250 Sq Yd', image: 'https://picsum.photos/seed/3/800/600', phase: '8', facing: 'Corner' },
  { id: '4', title: 'Executive Commercial Office', price: 120000000, location: 'Blue Area', city: 'Islamabad', type: 'Commercial', beds: 0, baths: 2, area: '1200 Sq Ft', image: 'https://picsum.photos/seed/4/800/600', yearBuilt: 2020 },
  { id: '5', title: 'Spanish Design House', price: 55000000, location: 'Lake City', city: 'Lahore', type: 'House', beds: 4, baths: 5, area: '10 Marla', image: 'https://picsum.photos/seed/5/800/600', phase: 'M1', yearBuilt: 2021, facing: 'North' },
  { id: '6', title: 'Sea Facing Apartment', price: 38000000, location: 'Clifton Block 4', city: 'Karachi', type: 'Apartment', beds: 2, baths: 3, area: '1800 Sq Ft', image: 'https://picsum.photos/seed/6/800/600', phase: '4', yearBuilt: 2019, facing: 'West' },
  // Adding more to reach 20+
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: (i + 7).toString(),
    title: `Premium Property ${i + 7}`,
    price: Math.floor(Math.random() * 90000000) + 10000000,
    location: `Sector ${String.fromCharCode(65 + i)}`,
    city: ['Karachi', 'Lahore', 'Islamabad'][Math.floor(Math.random() * 3)] as any,
    type: ['House', 'Villa', 'Apartment', 'Plot'][Math.floor(Math.random() * 4)] as any,
    beds: Math.floor(Math.random() * 6),
    baths: Math.floor(Math.random() * 6),
    area: '250 Sq Yd',
    image: `https://picsum.photos/seed/auto${i+7}/800/600`,
    phase: Math.floor(Math.random() * 8 + 1).toString()
  }))
] as Property[];

export const AGENTS = [
  { id: '1', name: 'Zubair Ahmed', company: 'Elite Real Estate', rating: 4.8, phone: '+92 300 1234567', image: 'https://picsum.photos/seed/z1/200/200' },
  { id: '2', name: 'Saima Khan', company: 'Unique Properties', rating: 4.9, phone: '+92 312 9876543', image: 'https://picsum.photos/seed/s1/200/200' },
  { id: '3', name: 'Farhan Ali', company: 'Prime Builders', rating: 4.7, phone: '+92 333 4445556', image: 'https://picsum.photos/seed/f1/200/200' }
];

export const BLOG_POSTS = [
  { slug: 'pakistan-real-estate-trends-2024', title: 'Pakistan Real Estate Trends 2024', excerpt: 'An in-depth look at where the market is heading this year.', date: 'Oct 24, 2024', image: 'https://picsum.photos/seed/blog1/800/500' },
  { slug: 'buying-v-renting-karachi', title: 'Buying vs Renting in Karachi', excerpt: 'Is it better to invest now or wait? We analyze the Clifton market.', date: 'Oct 20, 2024', image: 'https://picsum.photos/seed/blog2/800/500' },
  { slug: 'islamabad-investment-hotspots', title: 'Islamabad Investment Hotspots', excerpt: 'The top 5 sectors to watch in the capital city.', date: 'Oct 15, 2024', image: 'https://picsum.photos/seed/blog3/800/500' }
];
