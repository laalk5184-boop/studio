
export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: 'Karachi';
  type: 'House' | 'Villa' | 'Apartment' | 'Commercial' | 'Plot';
  beds: number;
  baths: number;
  area: string;
  image: string;
  featured?: boolean;
  phase?: string;
  yearBuilt?: number;
  facing?: string;
  rating: number;
  reviews: number;
}

export const PROPERTIES: Property[] = [
  { id: '1', title: 'Modern 500 Sq Yd Villa', price: 125000000, location: 'DHA Phase 6', city: 'Karachi', type: 'Villa', beds: 5, baths: 6, area: '500 Sq Yd', image: 'https://picsum.photos/seed/k1/800/600', featured: true, phase: '6', yearBuilt: 2022, facing: 'East', rating: 4.9, reviews: 34 },
  { id: '2', title: 'Luxury Penthouse', price: 45000000, location: 'Emaar Oceanfront', city: 'Karachi', type: 'Apartment', beds: 3, baths: 4, area: '3200 Sq Ft', image: 'https://picsum.photos/seed/k2/800/600', featured: true, phase: '8', yearBuilt: 2023, facing: 'Sea View', rating: 4.7, reviews: 28 },
  { id: '3', title: 'Corner Plot 250 Sq Yd', price: 35000000, location: 'Bahria Town Karachi', city: 'Karachi', type: 'Plot', beds: 0, baths: 0, area: '250 Sq Yd', image: 'https://picsum.photos/seed/k3/800/600', phase: 'Precinct 1', facing: 'Corner', rating: 5.0, reviews: 56 },
  { id: '4', title: 'Executive Commercial Office', price: 85000000, location: 'I.I. Chundrigar Road', city: 'Karachi', type: 'Commercial', beds: 0, baths: 2, area: '1500 Sq Ft', image: 'https://picsum.photos/seed/k4/800/600', yearBuilt: 2020, rating: 4.6, reviews: 19 },
  { id: '5', title: 'Spanish Design House', price: 65000000, location: 'Gulshan-e-Iqbal Block 4', city: 'Karachi', type: 'House', beds: 4, baths: 5, area: '400 Sq Yd', image: 'https://picsum.photos/seed/k5/800/600', phase: '4', yearBuilt: 2021, facing: 'North', rating: 4.8, reviews: 42 },
  { id: '6', title: 'Sea Facing Apartment', price: 38000000, location: 'Clifton Block 4', city: 'Karachi', type: 'Apartment', beds: 2, baths: 3, area: '1800 Sq Ft', image: 'https://picsum.photos/seed/k6/800/600', phase: '4', yearBuilt: 2019, facing: 'West', rating: 4.5, reviews: 23 },
  { id: '7', title: 'DHA Phase 8 Elite Villa', price: 145000000, location: 'DHA Phase 8', city: 'Karachi', type: 'Villa', beds: 6, baths: 7, area: '1000 Sq Yd', image: 'https://picsum.photos/seed/k7/800/600', featured: true, phase: '8', rating: 4.9, reviews: 45 },
  { id: '8', title: 'North Nazimabad Residency', price: 42000000, location: 'North Nazimabad Block L', city: 'Karachi', type: 'House', beds: 4, baths: 4, area: '240 Sq Yd', image: 'https://picsum.photos/seed/k8/800/600', phase: 'L', rating: 4.7, reviews: 12 },
  { id: '9', title: 'Commercial Plaza Tariq Road', price: 450000000, location: 'Tariq Road', city: 'Karachi', type: 'Commercial', beds: 0, baths: 8, area: '600 Sq Yd', image: 'https://picsum.photos/seed/k9/800/600', rating: 4.8, reviews: 89 },
  { id: '10', title: 'Modern House PECHS', price: 78000000, location: 'PECHS Block 2', city: 'Karachi', type: 'House', beds: 5, baths: 5, area: '500 Sq Yd', image: 'https://picsum.photos/seed/k10/800/600', phase: '2', rating: 4.9, reviews: 31 },
  { id: '11', title: 'DHA Phase 5 Residence', price: 72000000, location: 'DHA Phase 5', city: 'Karachi', type: 'House', beds: 4, baths: 4, area: '500 Sq Yd', image: 'https://picsum.photos/seed/k11/800/600', phase: '5', rating: 4.6, reviews: 22 },
  { id: '12', title: 'Gulistan-e-Johar Apartment', price: 18000000, location: 'Block 15', city: 'Karachi', type: 'Apartment', beds: 3, baths: 3, area: '1400 Sq Ft', image: 'https://picsum.photos/seed/k12/800/600', phase: '15', rating: 4.4, reviews: 15 },
  { id: '13', title: 'Commercial Plot DHA 6', price: 195000000, location: 'DHA Phase 6', city: 'Karachi', type: 'Plot', beds: 0, baths: 0, area: '200 Sq Yd', image: 'https://picsum.photos/seed/k13/800/600', phase: '6', rating: 4.9, reviews: 10 },
  { id: '14', title: 'Clifton Beach Villa', price: 210000000, location: 'Clifton Block 2', city: 'Karachi', type: 'Villa', beds: 5, baths: 6, area: '1000 Sq Yd', image: 'https://picsum.photos/seed/k14/800/600', phase: '2', rating: 5.0, reviews: 67 },
  { id: '15', title: 'Malir Cantt Villa', price: 88000000, location: 'Malir Cantt', city: 'Karachi', type: 'Villa', beds: 4, baths: 4, area: '500 Sq Yd', image: 'https://picsum.photos/seed/k15/800/600', phase: 'Darya Khan', rating: 4.8, reviews: 29 },
  { id: '16', title: 'KDA Scheme 1 Residence', price: 135000000, location: 'KDA Scheme 1', city: 'Karachi', type: 'House', beds: 5, baths: 5, area: '600 Sq Yd', image: 'https://picsum.photos/seed/k16/800/600', rating: 4.7, reviews: 18 },
  { id: '17', title: 'Defence View Apartment', price: 15000000, location: 'Defence View Phase 2', city: 'Karachi', type: 'Apartment', beds: 2, baths: 2, area: '1000 Sq Ft', image: 'https://picsum.photos/seed/k17/800/600', phase: '2', rating: 4.5, reviews: 14 },
  { id: '18', title: 'Karsaz Elite House', price: 188000000, location: 'Karsaz', city: 'Karachi', type: 'House', beds: 6, baths: 6, area: '1000 Sq Yd', image: 'https://picsum.photos/seed/k18/800/600', rating: 4.9, reviews: 52 },
  { id: '19', title: 'Garden East Commercial Office', price: 55000000, location: 'Garden East', city: 'Karachi', type: 'Commercial', beds: 0, baths: 2, area: '1500 Sq Ft', image: 'https://picsum.photos/seed/k19/800/600', rating: 4.4, reviews: 9 },
  { id: '20', title: 'Scheme 33 Plot', price: 22000000, location: 'Scheme 33', city: 'Karachi', type: 'Plot', beds: 0, baths: 0, area: '240 Sq Yd', image: 'https://picsum.photos/seed/k20/800/600', phase: 'Teachers Society', rating: 4.3, reviews: 7 },
  { id: '21', title: 'DHA Phase 2 Extension Villa', price: 92000000, location: 'DHA Phase 2 Ext', city: 'Karachi', type: 'Villa', beds: 4, baths: 4, area: '500 Sq Yd', image: 'https://picsum.photos/seed/k21/800/600', phase: 'Ext', rating: 4.8, reviews: 24 }
];

export const AGENTS = [
  { id: '1', name: 'Zubair Ahmed', company: 'Elite Real Estate Karachi', rating: 4.8, phone: '+92 342 3200070', image: 'https://picsum.photos/seed/kz1/200/200' },
  { id: '2', name: 'Saima Khan', company: 'STN Estate', rating: 4.9, phone: '+92 342 3200070', image: 'https://picsum.photos/seed/ks1/200/200' },
  { id: '3', name: 'Farhan Ali', company: 'Defence Properties', rating: 4.7, phone: '+92 342 3200070', image: 'https://picsum.photos/seed/kf1/200/200' }
];

export const BLOG_POSTS = [
  { 
    slug: 'buy-property-dha-karachi-complete-guide-2026', 
    title: 'How to Buy Property in DHA Karachi – Complete Guide 2026', 
    excerpt: 'Navigate the 2026 legal and financial landscape of DHA Karachi property acquisition with our expert guide.', 
    date: 'Jan 10, 2026', 
    image: 'https://picsum.photos/seed/blog-dha-2026/800/500',
    category: 'Legal Updates'
  },
  { 
    slug: 'best-locations-invest-karachi-2026', 
    title: 'Top 10 Best Locations to Invest in Karachi for 2026', 
    excerpt: 'Detailed analysis of high-ROI zones in Karachi for 2026, from DHA Phase 8 to Scheme 33.', 
    date: 'Jan 15, 2026', 
    image: 'https://picsum.photos/seed/blog-invest-2026/800/500',
    category: 'Market Trends'
  },
  { 
    slug: 'property-investment-vs-bank-savings-2026', 
    title: 'Property Investment vs Bank Savings – 2026 Comparison', 
    excerpt: 'Comparing 2026 long-term returns, tax benefits, and risk profiles of real estate vs bank savings in Pakistan.', 
    date: 'Jan 20, 2026', 
    image: 'https://picsum.photos/seed/blog-vs-2026/800/500',
    category: 'Market Trends'
  },
  {
    slug: 'legal-documentation-property-karachi-2026',
    title: 'Legal Documentation Needed for Property Purchase in Karachi 2026',
    excerpt: 'Essential 2026 paperwork verified list for closing your Karachi property deal securely.',
    date: 'Jan 25, 2026',
    image: 'https://picsum.photos/seed/blog-legal-2026/800/500',
    category: 'Legal Updates'
  },
  {
    slug: 'dha-karachi-vs-bahria-town-karachi-2026',
    title: 'DHA Karachi vs Bahria Town Karachi – 2026 Comparison',
    excerpt: 'The ultimate 2026 showdown between Karachi\'s top two luxury housing societies.',
    date: 'Feb 01, 2026',
    image: 'https://picsum.photos/seed/blog-vs-db-2026/800/500',
    category: 'Investment Guides'
  },
  {
    slug: 'verify-property-ownership-dha-2026',
    title: 'How to Verify Property Ownership in DHA Karachi – 2026 Guide',
    excerpt: 'Updated 2026 DHA verification process to ensure a secure and authentic transaction.',
    date: 'Feb 05, 2026',
    image: 'https://picsum.photos/seed/blog-verify-2026/800/500',
    category: 'Legal Updates'
  },
  {
    slug: 'property-price-trends-dha-karachi-2026',
    title: '2026 Property Price Trends in DHA Karachi',
    excerpt: 'Analyzing 2026 seasonal shifts and economic indicators shaping DHA Karachi\'s market.',
    date: 'Feb 10, 2026',
    image: 'https://picsum.photos/seed/blog-trends-2026/800/500',
    category: 'Market Trends'
  },
  {
    slug: 'mortgage-bank-loan-pakistan-2026',
    title: 'How to Get a Mortgage/Bank Loan for Property in Pakistan 2026',
    excerpt: 'Securing financing in the 2026 banking landscape of Pakistan for your dream home.',
    date: 'Feb 15, 2026',
    image: 'https://picsum.photos/seed/blog-loan-2026/800/500',
    category: 'Finance'
  },
  {
    slug: 'rental-property-investment-roi-karachi-2026',
    title: 'Rental Property Investment – 2026 Tips for Maximum ROI in Karachi',
    excerpt: 'Maximizing your 2026 rental yields in Karachi\'s high-demand residential sectors.',
    date: 'Feb 20, 2026',
    image: 'https://picsum.photos/seed/blog-rental-2026/800/500',
    category: 'Investment Guides'
  },
  {
    slug: 'future-developments-dha-karachi-2026-2030',
    title: 'Future Developments in DHA Karachi (2026-2030)',
    excerpt: 'Upcoming 2026 mega-projects and infrastructure shaping DHA Karachi\'s future over the next decade.',
    date: 'Feb 25, 2026',
    image: 'https://picsum.photos/seed/blog-future-2026/800/500',
    category: 'Future Projects'
  }
];
