
"use client";

import React, { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from '@/components/Logo';
import { BLOG_POSTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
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
  HelpCircle,
  TrendingDown,
  LineChart,
  LayoutGrid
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
            <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white font-black rounded-xl">
              <Share2 className="w-4 h-4 mr-2" /> Share on WhatsApp
            </Button>
            <Button variant="outline" className="font-black rounded-xl border-primary/10">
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
    default: return <p>Article content coming soon...</p>;
  }
}

function DHAGuideContent() {
  return (
    <div className="space-y-8">
      <p>DHA Karachi remains the benchmark for elite living in Pakistan. Whether you are looking for a plot in <strong>DHA Phase 8</strong> or a modern villa in <strong>DHA Phase 6</strong>, understanding the acquisition process is critical for a safe transaction. In this guide, we break down the 7-step process for 2025.</p>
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
      <h3 className="text-3xl font-black font-headline pt-8 italic">Budget Planning</h3>
      <p>Prices in DHA vary significantly. While a 500 Sq Yd plot in Phase 6 can range between <strong>12 to 15 Crore</strong>, Phase 8 Extension offers entry points around <strong>4 to 6 Crore</strong>. Factor in transfer fees and taxes (FBR/CVT).</p>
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
      <p>Investing in Karachi requires localized knowledge. The city is expanding, and sectors like <strong>Scheme 33</strong> are becoming the new focus for medium-range investors, while <strong>DHA Phase 8</strong> remains the king of high-end ROI.</p>
      <div className="p-10 glass border border-primary/20 rounded-[3rem] space-y-8">
        <h3 className="text-2xl font-black font-headline text-center italic">Karachi Hotspot Map 2025</h3>
        <div className="flex flex-wrap gap-4 justify-center">
           {['DHA', 'Clifton', 'Bahria', 'Scheme 33', 'PECHS', 'North Nazimabad'].map(l => (
             <Badge key={l} className="bg-primary text-background py-2 px-6 rounded-xl font-bold">{l}</Badge>
           ))}
        </div>
      </div>
      <div className="space-y-8">
        {locations.map((loc, i) => (
          <div key={loc.name} className="flex gap-6 items-start p-6 hover:bg-muted/30 transition-colors rounded-2xl">
            <span className="text-4xl font-black font-headline text-primary opacity-20">0{i+1}</span>
            <div className="space-y-2">
              <h4 className="text-2xl font-black font-headline">{loc.name}</h4>
              <p className="text-muted-foreground">Premium residential zone with top-tier security. {loc.name} has seen a 15% value increase in the last quarter.</p>
              <div className="flex gap-4 text-xs font-bold text-primary"><span>💰 {loc.price}</span><span>📈 {loc.roi} ROI</span></div>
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
      <p>With the fluctuating interest rates in Pakistan, many Karachi investors are asking: <strong>Is real estate still better than a savings account?</strong> We compare the ROI and risk of Karachi property against bank deposits.</p>
      <div className="overflow-hidden rounded-[2.5rem] border border-primary/10 shadow-xl">
        <table className="w-full text-left bg-white/5 backdrop-blur">
          <thead>
            <tr className="bg-primary text-background font-black uppercase tracking-widest text-[10px]"><th className="p-6">Feature</th><th className="p-6">Karachi Real Estate</th><th className="p-6">Bank Savings</th></tr>
          </thead>
          <tbody className="divide-y divide-primary/5 font-medium">
            <tr><td className="p-6 bg-muted/20">Average ROI</td><td className="p-6 text-green-500 font-bold">18% - 25%</td><td className="p-6 text-red-500">12% - 16%</td></tr>
            <tr><td className="p-6 bg-muted/20">Ownership</td><td className="p-6">Tangible Asset (Plot/House)</td><td className="p-6">Digital/Paper Currency</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LegalDocContent() {
  return (
    <div className="space-y-10">
      <p>Secure your investment by ensuring every legal document is authenticated. In Karachi, the documentation process can be complex involving multiple government departments.</p>
      <div className="grid md:grid-cols-2 gap-8 p-10 bg-primary/5 rounded-[3rem] border border-primary/10">
        <div className="space-y-4">
          <h4 className="font-black text-xl text-primary flex items-center gap-2"><FileText className="w-5 h-5" /> Mandatory Documents</h4>
          <ul className="space-y-2 text-sm font-medium">
             <li>• Allotment Letter (Original)</li>
             <li>• Mutation/Transfer Letter</li>
             <li>• Tax Receipt (FBR/CVT)</li>
             <li>• NDC (No Demand Certificate)</li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
           <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center border-4 border-dashed border-primary/20">
              <ShieldCheck className="w-16 h-16 text-primary" />
           </div>
        </div>
      </div>
    </div>
  );
}

function MistakesContent() {
  return (
    <div className="space-y-10">
      <p>Avoid common pitfalls that could cost you millions. Our experts list the 7 mistakes most Karachi buyers make during their first purchase.</p>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          { icon: '🚫', title: 'Skipping Verification', desc: 'Never pay without DHA office verification.' },
          { icon: '💸', title: 'Ignoring Hidden Costs', desc: 'Transfer fees and taxes add up to 5%.' },
          { icon: '📍', title: 'Bad Location Selection', desc: 'Avoid choosing plots in unpopulated precincts.' },
          { icon: '🗣️', title: 'Following Rumors', desc: 'Always trust data-backed market analysis.' },
        ].map(item => (
          <div key={item.title} className="p-6 bg-muted/30 rounded-2xl flex gap-4">
             <span className="text-3xl">{item.icon}</span>
             <div><h4 className="font-black">{item.title}</h4><p className="text-xs text-muted-foreground">{item.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VerifyOwnershipContent() {
  return (
    <div className="space-y-10">
      <p>A step-by-step guide to verifying property ownership in DHA Karachi to prevent fraud.</p>
      <div className="p-10 border-2 border-dashed border-primary/20 rounded-[3rem] space-y-6">
         <h4 className="text-center font-black text-2xl">DHA Verification Flow</h4>
         <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="p-4 bg-primary text-background rounded-xl">1. Get Documents</div>
            <ArrowRight className="hidden md:block" />
            <div className="p-4 bg-primary text-background rounded-xl">2. Visit DHA Office</div>
            <ArrowRight className="hidden md:block" />
            <div className="p-4 bg-primary text-background rounded-xl">3. Pay Verification Fee</div>
         </div>
      </div>
    </div>
  );
}

function MarketTrendsContent() {
  return (
    <div className="space-y-10">
      <p>Timing is everything. Discover the seasonal shifts in Karachi's real estate market for 2025.</p>
      <div className="p-10 glass border border-primary/20 rounded-[3rem] text-center">
         <LineChart className="w-20 h-20 mx-auto text-primary opacity-20 mb-4" />
         <h4 className="text-xl font-black italic">Projected 2025 Price Trend</h4>
         <p className="text-sm text-muted-foreground">Prices are expected to stabilize in Q2 with a 12% rise by Q4.</p>
      </div>
    </div>
  );
}

function RentalROIContent() {
  return (
    <div className="space-y-10">
      <p>Maxmize your monthly passive income through strategic property rental in Clifton and DHA.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {['Furnished Apts', 'DHA Phase 6', 'Emaar'].map(t => (
           <div key={t} className="p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
              <h5 className="font-bold">{t}</h5>
              <p className="text-2xl font-black text-primary">6% - 8%</p>
              <p className="text-[10px] uppercase font-black">Annual Yield</p>
           </div>
         ))}
      </div>
    </div>
  );
}

function MortgageContent() {
  return (
    <div className="space-y-10">
      <p>Securing a bank loan for your Karachi property is now easier with the new specialized housing finance schemes.</p>
      <div className="p-8 bg-muted rounded-[2rem] space-y-4">
         <h4 className="font-black flex items-center gap-2"><CheckCircle2 className="text-green-500" /> Eligibility Criteria</h4>
         <ul className="space-y-2 text-sm">
            <li>• Minimum age: 25 years</li>
            <li>• Clean Credit Bureau (CIB) report</li>
            <li>• Stable employment (min 3 years)</li>
         </ul>
      </div>
    </div>
  );
}

function FutureProjectsContent() {
  return (
    <div className="space-y-10">
      <p>From DHA Phase 8 extension to the Malir Expressway, these mega-projects will redefine Karachi's skyline by 2030.</p>
      <div className="grid grid-cols-2 gap-4">
         {['Malir Expressway', 'DHA Extension', 'Clifton Waterfront', 'Karsaz Smart City'].map(p => (
           <div key={p} className="p-4 border border-primary/10 rounded-xl flex items-center gap-3">
              <LayoutGrid className="w-4 h-4 text-primary" />
              <span className="font-bold text-sm">{p}</span>
           </div>
         ))}
      </div>
    </div>
  );
}
