
"use client";

import React, { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from '@/components/Logo';
import { BLOG_POSTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Calendar, 
  Tag, 
  MessageSquare, 
  Share2, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight,
  Info,
  FileText,
  TrendingDown,
  LineChart,
  LayoutGrid,
  Check
} from 'lucide-react';

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6 bg-background">
        <h1 className="text-4xl font-black font-headline">Article Not Found</h1>
        <p className="text-muted-foreground">The guide you are looking for is being updated by our Karachi research team.</p>
        <Link href="/blog"><Button>Back to Insights</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <div className="flex gap-4">
            <Link href="/blog">
              <Button variant="ghost" className="font-bold"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <header className="space-y-6 text-center">
          <div className="flex justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-primary">
            <span className="flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full"><Tag className="w-3 h-3" /> {post.category}</span>
            <span className="flex items-center gap-2 bg-muted px-4 py-1.5 rounded-full"><Calendar className="w-3 h-3" /> {post.date}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-headline tracking-tighter leading-[1.1]">{post.title}</h1>
          <p className="text-xl text-muted-foreground font-medium italic">Expert analysis by STN Estate Research Division</p>
        </header>

        <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-primary/10 shadow-2xl">
          <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        </div>

        <article className="prose prose-slate prose-xl dark:prose-invert max-w-none space-y-10 font-body">
          {renderArticleContent(slug)}

          <div className="flex flex-wrap gap-4 pt-12 border-t border-primary/10">
            <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white font-black rounded-xl h-12 px-6">
              <Share2 className="w-4 h-4 mr-2" /> Share on WhatsApp
            </Button>
            <Button variant="outline" className="font-black rounded-xl border-primary/10 h-12 px-6">
              <Share2 className="w-4 h-4 mr-2" /> Facebook
            </Button>
          </div>
        </article>

        <section className="p-12 glass rounded-[3rem] border border-primary/20 space-y-8 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-32 h-32 text-primary" />
          </div>
          <h2 className="text-4xl font-black font-headline tracking-tighter">Ready to <span className="gradient-gold">Invest?</span></h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            STN Estate has assisted over 5,000 clients in finding their perfect property in Karachi. Let our regional experts guide your next move.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-background font-black rounded-xl h-14 px-10 shadow-xl shadow-primary/20" asChild>
              <a href="https://wa.me/923423200070" target="_blank">
                <MessageSquare className="w-5 h-5 mr-2" /> Consult Karachi Experts
              </a>
            </Button>
            <Link href="/marketplace">
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-xl font-black border-primary/20 hover:border-primary">
                Explore Listings <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

function renderArticleContent(slug: string) {
  switch (slug) {
    case 'buy-property-dha-karachi-complete-guide-2025': return <DHAGuideContent />;
    case 'best-locations-invest-karachi-2025': return <BestLocationsContent />;
    case 'property-investment-vs-bank-savings': return <PropertyVsBankContent />;
    case 'legal-documentation-needed-for-property-karachi': return <LegalDocContent />;
    case '7-common-mistakes-to-avoid-buying-house': return <MistakesContent />;
    case 'how-to-verify-property-ownership-dha-karachi': return <VerifyOwnershipContent />;
    case 'best-time-to-buy-property-karachi-2025': return <MarketTrendsContent />;
    case 'rental-property-investment-tips-roi': return <RentalROIContent />;
    case 'how-to-get-mortgage-bank-loan-pakistan': return <MortgageContent />;
    case 'future-developments-dha-karachi-2030': return <FutureProjectsContent />;
    default: return <p>Article content is being refined for the 2025 market.</p>;
  }
}

function DHAGuideContent() {
  return (
    <div className="space-y-10">
      <p className="leading-relaxed">
        DHA Karachi remains the benchmark for elite living in Pakistan. For decades, it has stood as the premier choice for both luxury living and secure long-term investment. Whether you are looking for a plot in <strong>DHA Phase 8</strong> or a modern villa in <strong>DHA Phase 6</strong>, understanding the acquisition process is critical for a safe transaction.
      </p>

      <div className="p-8 bg-muted/50 rounded-[2rem] border border-primary/10 space-y-6">
        <h3 className="text-2xl font-black font-headline flex items-center gap-3"><Info className="text-primary" /> Buying Process Infographic</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { step: '1', icon: '🔑', label: 'Selection' },
            { step: '2', icon: '📝', label: 'Token' },
            { step: '3', icon: '📄', label: 'Verification' },
            { step: '4', icon: '💰', label: 'Payment' },
            { step: '5', icon: '📄', label: 'Transfer' },
            { step: '6', icon: '🏠', label: 'Possession' },
            { step: '7', icon: '✅', label: 'Verified' },
          ].map((item) => (
            <div key={item.step} className="p-4 bg-background rounded-2xl border border-primary/5 text-center space-y-2">
              <span className="text-3xl">{item.icon}</span>
              <p className="text-[10px] font-black uppercase tracking-widest text-primary">Step {item.step}</p>
              <h4 className="font-bold text-xs">{item.label}</h4>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-3xl font-black font-headline pt-8 italic">Step 1: Market Research and Budgeting</h3>
      <p>
        The first step in any successful real estate venture is a deep dive into the current market trends. Prices in DHA vary significantly. While a 500 Sq Yd plot in Phase 6 can range between <strong>12 to 15 Crore</strong>, Phase 8 Extension offers entry points around <strong>4 to 6 Crore</strong>. Factor in transfer fees and taxes (FBR/CVT).
      </p>

      <h3 className="text-3xl font-black font-headline pt-8 italic">Step 2: Legal Verification</h3>
      <p>
        Never commit to a purchase without verifying the <strong>Allotment Letter</strong> and the <strong>Site Map</strong> at the DHA Office. STN Estate recommends always obtaining an NDC (No Demand Certificate) before the final transfer. This ensures there are no outstanding dues or legal disputes associated with the property.
      </p>
    </div>
  );
}

function BestLocationsContent() {
  const locations = [
    { name: 'DHA Phase 8', price: 'PKR 8 Cr - 25 Cr', roi: 'High', tag: 'Elite Luxury' },
    { name: 'Bahria Town Precinct 1', price: 'PKR 2.5 Cr - 6 Cr', roi: 'Steady', tag: 'Family Friendly' },
    { name: 'Emaar Oceanfront', price: 'PKR 4 Cr - 15 Cr', roi: 'Premium', tag: 'Waterfront' },
  ];
  return (
    <div className="space-y-10">
      <p>
        Investing in Karachi requires localized knowledge. The city is expanding rapidly, and sectors like <strong>Scheme 33</strong> are becoming the new focus for medium-range investors, while <strong>DHA Phase 8</strong> remains the king of high-end ROI.
      </p>
      
      <div className="p-10 glass border border-primary/20 rounded-[3rem] space-y-8">
        <h3 className="text-2xl font-black font-headline text-center italic">Karachi Hotspot Map 2025</h3>
        <div className="flex flex-wrap gap-4 justify-center">
           {['DHA', 'Clifton', 'Bahria', 'Scheme 33', 'PECHS', 'North Nazimabad'].map(l => (
             <Badge key={l} className="bg-primary text-background py-2 px-6 rounded-xl font-bold">{l}</Badge>
           ))}
        </div>
      </div>

      <div className="space-y-12">
        {locations.map((loc, i) => (
          <div key={loc.name} className="flex gap-6 items-start p-8 hover:bg-muted/30 transition-all rounded-[2rem] border border-transparent hover:border-primary/10">
            <span className="text-4xl font-black font-headline text-primary opacity-20 shrink-0">0{i+1}</span>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-2xl font-black font-headline">{loc.name}</h4>
                <Badge variant="secondary" className="font-bold">{loc.tag}</Badge>
              </div>
              <p className="text-muted-foreground">
                Premium residential zone with top-tier security. {loc.name} has seen a 15% value increase in the last quarter due to new infrastructure developments.
              </p>
              <div className="flex gap-8 text-sm font-black text-primary">
                <span className="flex items-center gap-2">💰 {loc.price}</span>
                <span className="flex items-center gap-2">📈 {loc.roi} ROI</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PropertyVsBankContent() {
  return (
    <div className="space-y-10">
      <p>
        With the fluctuating interest rates in Pakistan, many Karachi investors are asking: <strong>Is real estate still better than a savings account?</strong> We compare the ROI and risk of Karachi property against bank deposits to give you the clarity you need.
      </p>

      <div className="overflow-hidden rounded-[2.5rem] border border-primary/10 shadow-xl">
        <table className="w-full text-left bg-white/5 backdrop-blur">
          <thead>
            <tr className="bg-primary text-background font-black uppercase tracking-widest text-[10px]">
              <th className="p-6">Feature</th>
              <th className="p-6">Karachi Real Estate</th>
              <th className="p-6">Bank Savings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5 font-medium">
            <tr>
              <td className="p-6 bg-muted/20">Average ROI</td>
              <td className="p-6 text-green-500 font-bold">18% - 25% (Annual)</td>
              <td className="p-6 text-red-500">12% - 16% (Subject to T-Bills)</td>
            </tr>
            <tr>
              <td className="p-6 bg-muted/20">Asset Type</td>
              <td className="p-6">Tangible Asset (Plot/House)</td>
              <td className="p-6">Digital/Paper Currency</td>
            </tr>
            <tr>
              <td className="p-6 bg-muted/20">Inflation Hedge</td>
              <td className="p-6 flex items-center gap-2 text-green-500"><Check className="w-4 h-4" /> Strong</td>
              <td className="p-6 flex items-center gap-2 text-red-500">Weak</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="pt-6">
        Real estate acts as a natural hedge against inflation. When the value of the Rupee decreases, property prices in Karachi typically surge, protecting your wealth in a way that bank deposits cannot match.
      </p>
    </div>
  );
}

function LegalDocContent() {
  return (
    <div className="space-y-10">
      <p>
        Secure your investment by ensuring every legal document is authenticated. In Karachi, the documentation process can be complex involving multiple government departments.
      </p>
      <div className="grid md:grid-cols-2 gap-8 p-10 bg-primary/5 rounded-[3rem] border border-primary/10">
        <div className="space-y-6">
          <h4 className="font-black text-2xl text-primary flex items-center gap-2"><FileText className="w-6 h-6" /> Mandatory Documents</h4>
          <ul className="space-y-4 font-medium">
             <li className="flex items-start gap-2"><span>•</span> <strong>Allotment Letter:</strong> The original proof of ownership from DHA or KDA.</li>
             <li className="flex items-start gap-2"><span>•</span> <strong>Mutation Letter:</strong> Records the change of ownership in government files.</li>
             <li className="flex items-start gap-2"><span>•</span> <strong>Tax Receipt:</strong> Evidence of paid FBR and CVT taxes.</li>
             <li className="flex items-start gap-2"><span>•</span> <strong>NDC:</strong> The 'No Demand Certificate' confirming zero liabilities.</li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
           <div className="w-48 h-48 bg-primary/10 rounded-full flex items-center justify-center border-4 border-dashed border-primary/20">
              <ShieldCheck className="w-24 h-24 text-primary animate-pulse" />
           </div>
        </div>
      </div>
    </div>
  );
}

function MistakesContent() {
  return (
    <div className="space-y-10">
      <p>
        Avoid common pitfalls that could cost you millions. Our experts list the 7 mistakes most Karachi buyers make during their first purchase, based on over 10 years of market observation.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          { icon: '🚫', title: 'Skipping Verification', desc: 'Never pay without DHA office verification.' },
          { icon: '💸', title: 'Ignoring Hidden Costs', desc: 'Transfer fees and taxes add up to 5%.' },
          { icon: '📍', title: 'Bad Location Selection', desc: 'Avoid choosing plots in unpopulated precincts.' },
          { icon: '🗣️', title: 'Following Rumors', desc: 'Always trust data-backed market analysis.' },
          { icon: '📑', title: 'Incomplete Paperwork', desc: 'Ensure all taxes are cleared before transfer.' },
          { icon: '🔍', title: 'Missing Site Visit', desc: 'Always physically verify the plot location.' },
        ].map(item => (
          <div key={item.title} className="p-8 bg-muted/30 rounded-[2rem] flex gap-6 hover:bg-muted/50 transition-colors">
             <span className="text-4xl">{item.icon}</span>
             <div><h4 className="font-black text-xl mb-2">{item.title}</h4><p className="text-sm text-muted-foreground">{item.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VerifyOwnershipContent() {
  return (
    <div className="space-y-10">
      <p>A step-by-step guide to verifying property ownership in DHA Karachi to prevent fraud. Safety is our priority at STN Estate.</p>
      <div className="p-10 border-2 border-dashed border-primary/20 rounded-[3rem] space-y-10">
         <h4 className="text-center font-black text-3xl italic">DHA Verification Flow</h4>
         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 w-full p-6 bg-primary text-background rounded-2xl text-center font-black">1. Submit Request</div>
            <ArrowRight className="hidden md:block text-primary" />
            <div className="flex-1 w-full p-6 bg-primary text-background rounded-2xl text-center font-black">2. Pay Fee</div>
            <ArrowRight className="hidden md:block text-primary" />
            <div className="flex-1 w-full p-6 bg-primary text-background rounded-2xl text-center font-black">3. Official Stamp</div>
         </div>
      </div>
      <p className="text-center text-sm font-bold text-primary italic underline cursor-pointer">Download Sample Verification Form</p>
    </div>
  );
}

function MarketTrendsContent() {
  return (
    <div className="space-y-10">
      <p>Timing is everything. Discover the seasonal shifts in Karachi's real estate market for 2025 and learn when to buy for maximum appreciation.</p>
      <div className="p-12 glass border border-primary/20 rounded-[3rem] text-center space-y-6">
         <LineChart className="w-24 h-24 mx-auto text-primary opacity-20 floating" />
         <h4 className="text-2xl font-black italic">Projected 2025 Price Trend</h4>
         <p className="text-lg text-muted-foreground">Prices are expected to stabilize in Q2 with a 12-15% rise by Q4.</p>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Q1: Stable', 'Q2: Dip', 'Q3: Rise', 'Q4: Peak'].map(q => (
              <div key={q} className="p-4 bg-primary/10 rounded-xl font-bold text-xs">{q}</div>
            ))}
         </div>
      </div>
    </div>
  );
}

function RentalROIContent() {
  return (
    <div className="space-y-10">
      <p>Maximize your monthly passive income through strategic property rental in Clifton and DHA. High demand areas mean higher yields.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {[
           { area: 'Emaar Oceanfront', yield: '8.5%', tag: 'High Yield' },
           { area: 'DHA Phase 6', yield: '6.2%', tag: 'Stable' },
           { area: 'Bahria Heights', yield: '7.8%', tag: 'Growth' },
         ].map(t => (
           <div key={t.area} className="p-8 bg-primary/5 rounded-[2rem] border border-primary/10 text-center space-y-4">
              <Badge variant="outline">{t.tag}</Badge>
              <h5 className="font-black text-xl">{t.area}</h5>
              <p className="text-4xl font-black text-primary">{t.yield}</p>
              <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Annual Rental Yield</p>
           </div>
         ))}
      </div>
    </div>
  );
}

function MortgageContent() {
  return (
    <div className="space-y-10">
      <p>Securing a bank loan for your Karachi property is now easier with the new specialized housing finance schemes from top Pakistani banks.</p>
      <div className="p-10 bg-muted rounded-[2.5rem] space-y-8">
         <h4 className="font-black text-2xl flex items-center gap-2"><CheckCircle2 className="text-green-500" /> Eligibility Criteria</h4>
         <div className="grid md:grid-cols-2 gap-8">
            <ul className="space-y-4 text-lg">
               <li className="flex items-center gap-3"><Check className="text-primary" /> Minimum age: 25 years</li>
               <li className="flex items-center gap-3"><Check className="text-primary" /> Clean CIB Report</li>
               <li className="flex items-center gap-3"><Check className="text-primary" /> 3 Years Employment</li>
            </ul>
            <div className="p-6 bg-background rounded-2xl border border-primary/5">
               <h5 className="font-black text-primary mb-2">Expert Tip</h5>
               <p className="text-sm">Apply with a co-borrower to increase your maximum loan limit and improve approval chances.</p>
            </div>
         </div>
      </div>
    </div>
  );
}

function FutureProjectsContent() {
  return (
    <div className="space-y-10">
      <p>From DHA Phase 8 extension to the Malir Expressway, these mega-projects will redefine Karachi's skyline by 2030. Get ahead of the curve.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {[
           { p: 'Malir Expressway', impact: 'Connection to M9' },
           { p: 'DHA Phase 8 Extension', impact: '20,000+ New Units' },
           { p: 'Clifton Waterfront', impact: 'Luxury Hotels' },
           { p: 'BRT Green Line', impact: 'Transit Connectivity' },
         ].map(item => (
           <div key={item.p} className="p-6 border border-primary/10 rounded-2xl flex items-center gap-4 hover:border-primary transition-colors">
              <LayoutGrid className="w-8 h-8 text-primary shrink-0" />
              <div>
                <span className="font-black block">{item.p}</span>
                <span className="text-xs text-muted-foreground">{item.impact}</span>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
