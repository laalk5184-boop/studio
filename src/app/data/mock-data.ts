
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
  { id: '2', title: 'Luxury Penthouse', price: 45000000, location: 'Emar Oceanfront', city: 'Karachi', type: 'Apartment', beds: 3, baths: 4, area: '3200 Sq Ft', image: 'https://picsum.photos/seed/2/800/600', featured: true, phase: '8', yearBuilt: 2023, facing: 'Sea View' },
  { id: '3', title: 'Corner Plot 10 Marla', price: 25000000, location: 'Bahria Town Phase 8', city: 'Islamabad', type: 'Plot', beds: 0, baths: 0, area: '250 Sq Yd', image: 'https://picsum.photos/seed/3/800/600', phase: '8', facing: 'Corner' },
  { id: '4', title: 'Executive Commercial Office', price: 120000000, location: 'Blue Area', city: 'Islamabad', type: 'Commercial', beds: 0, baths: 2, area: '1200 Sq Ft', image: 'https://picsum.photos/seed/4/800/600', yearBuilt: 2020 },
  { id: '5', title: 'Spanish Design House', price: 55000000, location: 'Lake City', city: 'Lahore', type: 'House', beds: 4, baths: 5, area: '10 Marla', image: 'https://picsum.photos/seed/5/800/600', phase: 'M1', yearBuilt: 2021, facing: 'North' },
  { id: '6', title: 'Sea Facing Apartment', price: 38000000, location: 'Clifton Block 4', city: 'Karachi', type: 'Apartment', beds: 2, baths: 3, area: '1800 Sq Ft', image: 'https://picsum.photos/seed/6/800/600', phase: '4', yearBuilt: 2019, facing: 'West' },
  { id: '7', title: 'DHA Phase 8 Elite Villa', price: 145000000, location: 'DHA Phase 8', city: 'Karachi', type: 'Villa', beds: 6, baths: 7, area: '1000 Sq Yd', image: 'https://picsum.photos/seed/7/800/600', featured: true, phase: '8' },
  { id: '8', title: 'Gulberg Heights Apartment', price: 28000000, location: 'Gulberg III', city: 'Lahore', type: 'Apartment', beds: 2, baths: 2, area: '1400 Sq Ft', image: 'https://picsum.photos/seed/8/800/600', phase: '3' },
  { id: '9', title: 'Commercial Plaza Sector F-7', price: 450000000, location: 'Sector F-7', city: 'Islamabad', type: 'Commercial', beds: 0, baths: 8, area: '2 Kanal', image: 'https://picsum.photos/seed/9/800/600', phase: 'F-7' },
  { id: '10', title: 'Modern House Bahria Orchard', price: 32000000, location: 'Bahria Orchard', city: 'Lahore', type: 'House', beds: 3, baths: 4, area: '8 Marla', image: 'https://picsum.photos/seed/10/800/600', phase: 'Phase 2' },
  { id: '11', title: 'DHA Phase 5 Residence', price: 72000000, location: 'DHA Phase 5', city: 'Karachi', type: 'House', beds: 4, baths: 4, area: '500 Sq Yd', image: 'https://picsum.photos/seed/11/800/600', phase: '5' },
  { id: '12', title: 'Islamabad View Apartment', price: 18000000, location: 'E-11', city: 'Islamabad', type: 'Apartment', beds: 1, baths: 1, area: '800 Sq Ft', image: 'https://picsum.photos/seed/12/800/600', phase: 'E-11' },
  { id: '13', title: 'Commercial Plot DHA 6', price: 95000000, location: 'DHA Phase 6', city: 'Lahore', type: 'Plot', beds: 0, baths: 0, area: '4 Marla', image: 'https://picsum.photos/seed/13/800/600', phase: '6' },
  { id: '14', title: 'Clifton Beach Villa', price: 210000000, location: 'Clifton Block 2', city: 'Karachi', type: 'Villa', beds: 5, baths: 6, area: '1000 Sq Yd', image: 'https://picsum.photos/seed/14/800/600', phase: '2' },
  { id: '15', title: 'Bahria Enclave Villa', price: 48000000, location: 'Bahria Enclave', city: 'Islamabad', type: 'Villa', beds: 4, baths: 4, area: '10 Marla', image: 'https://picsum.photos/seed/15/800/600', phase: 'Sector A' },
  { id: '16', title: 'Askari 11 Apartment', price: 35000000, location: 'Askari 11', city: 'Lahore', type: 'Apartment', beds: 3, baths: 3, area: '2200 Sq Ft', image: 'https://picsum.photos/seed/16/800/600', phase: 'Sector B' },
  { id: '17', title: 'DHA Phase 2 Extension Plot', price: 15000000, location: 'DHA Phase 2', city: 'Islamabad', type: 'Plot', beds: 0, baths: 0, area: '1 Kanal', image: 'https://picsum.photos/seed/17/800/600', phase: '2' },
  { id: '18', title: 'Cantt Garden House', price: 88000000, location: 'Cavalry Ground', city: 'Lahore', type: 'House', beds: 5, baths: 5, area: '1 Kanal', image: 'https://picsum.photos/seed/18/800/600', phase: 'C' },
  { id: '19', title: 'PECHS Commercial Office', price: 55000000, location: 'PECHS Block 2', city: 'Karachi', type: 'Commercial', beds: 0, baths: 2, area: '1500 Sq Ft', image: 'https://picsum.photos/seed/19/800/600', phase: '2' },
  { id: '20', title: 'Bani Gala Heights Villa', price: 130000000, location: 'Bani Gala', city: 'Islamabad', type: 'Villa', beds: 5, baths: 6, area: '4 Kanal', image: 'https://picsum.photos/seed/20/800/600', phase: 'Hilltop' },
  { id: '21', title: 'DHA Phase 9 Townhouse', price: 42000000, location: 'DHA Phase 9 Prism', city: 'Lahore', type: 'House', beds: 3, baths: 3, area: '5 Marla', image: 'https://picsum.photos/seed/21/800/600', phase: 'Prism' }
];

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
