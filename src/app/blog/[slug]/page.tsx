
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
  Info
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
        {/* Article Header */}
        <header className="space-y-6 text-center">
          <div className="flex justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-primary">
            <span className="flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full"><Tag className="w-3 h-3" /> {post.category}</span>
            <span className="flex items-center gap-2 bg-muted px-4 py-1.5 rounded-full"><Calendar className="w-3 h-3" /> {post.date}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-headline tracking-tighter leading-[1.1]">{post.title}</h1>
          <p className="text-xl text-muted-foreground font-medium italic">Expert analysis by STN Estate Research Division</p>
        </header>

        {/* Feature Image */}
        <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-primary/10 shadow-2xl">
          <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        </div>

        {/* Article Content */}
        <article className="prose prose-slate prose-xl dark:prose-invert max-w-none space-y-10">
          {slug === 'buy-property-dha-karachi-complete-guide-2025' && <DHAGuideContent />}
          {slug === 'best-locations-invest-karachi-2025' && <BestLocationsContent />}
          {slug === 'property-investment-vs-bank-savings' && <PropertyVsBankContent />}

          {/* Social Share */}
          <div className="flex flex-wrap gap-4 pt-12 border-t border-primary/10">
            <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white font-black rounded-xl">
              <Share2 className="w-4 h-4 mr-2" /> Share on WhatsApp
            </Button>
            <Button variant="outline" className="font-black rounded-xl border-primary/10">
              <Share2 className="w-4 h-4 mr-2" /> Facebook
            </Button>
          </div>
        </article>

        {/* CTA Section */}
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

function DHAGuideContent() {
  return (
    <div className="space-y-8">
      <p className="text-lg leading-relaxed">
        DHA Karachi remains the benchmark for elite living in Pakistan. Whether you are looking for a plot in <strong>DHA Phase 8</strong> or a modern villa in <strong>DHA Phase 6</strong>, understanding the acquisition process is critical for a safe transaction. In this guide, we break down the 7-step process for 2025.
      </p>

      <div className="p-8 bg-muted/50 rounded-[2rem] border border-primary/10 space-y-6">
        <h3 className="text-2xl font-black font-headline flex items-center gap-3"><Info className="text-primary" /> Buying Process Infographic</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '1', icon: '🔑', label: 'Selection', desc: 'Identify phase & plot' },
            { step: '2', icon: '📝', label: 'Token', desc: 'Secure with deposit' },
            { step: '3', icon: '📄', label: 'Verification', desc: 'Verify from DHA office' },
            { step: '4', icon: '💰', label: 'Payment', desc: 'Execute sale agreement' },
            { step: '5', icon: '📄', label: 'Transfer', desc: 'DHA transfer set' },
            { step: '6', icon: '🏠', label: 'Possession', desc: 'Official possession' },
            { step: '7', icon: '✅', label: 'Verified', desc: 'Enjoy STN verified property' },
          ].map((item) => (
            <div key={item.step} className="p-4 bg-background rounded-2xl border border-primary/5 text-center space-y-2">
              <span className="text-3xl">{item.icon}</span>
              <p className="text-xs font-black uppercase tracking-widest text-primary">Step {item.step}</p>
              <h4 className="font-bold">{item.label}</h4>
              <p className="text-[10px] text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-3xl font-black font-headline pt-8 italic">1. Introduction: Why DHA Karachi?</h3>
      <p>DHA offers unparalleled security, planned infrastructure, and consistent ROI. With the expansion into Phase 8 and Phase 8 Extension, the investment horizon has shifted towards modern urban planning.</p>

      <h3 className="text-3xl font-black font-headline pt-8 italic">2. Budget Planning</h3>
      <p>Prices in DHA vary significantly. While a 500 Sq Yd plot in Phase 6 can range between <strong>12 to 15 Crore</strong>, Phase 8 Extension offers entry points around <strong>4 to 6 Crore</strong>. Factor in transfer fees and taxes (FBR/CVT).</p>

      <div className="grid md:grid-cols-2 gap-8 bg-primary/5 p-8 rounded-3xl">
        <div className="space-y-4">
          <h4 className="font-black text-xl text-primary">Documentation Checklist</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Original Allotment Letter</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> CNIC Copies of Buyer/Seller</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Transfer Fee Challans</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Membership Certificate</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-black text-xl text-primary">Common Mistakes</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li className="flex items-center gap-2 text-red-500">❌ Skipping Site Visit</li>
            <li className="flex items-center gap-2 text-red-500">❌ Cash payments outside banking channels</li>
            <li className="flex items-center gap-2 text-red-500">❌ Not checking plot litigation status</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function BestLocationsContent() {
  const locations = [
    { name: 'DHA Phase 8', price: 'PKR 8 Cr - 25 Cr', roi: 'High', tag: 'Elite Luxury' },
    { name: 'Bahria Town Precinct 1', price: 'PKR 2.5 Cr - 6 Cr', roi: 'Steady', tag: 'Family Friendly' },
    { name: 'Emaar Oceanfront', price: 'PKR 4 Cr - 15 Cr', roi: 'Premium', tag: 'Waterfront' },
    { name: 'Gulshan Block 4', price: 'PKR 3 Cr - 10 Cr', roi: 'Moderate', tag: 'Central' },
    { name: 'North Nazimabad Block L', price: 'PKR 2.5 Cr - 8 Cr', roi: 'High', tag: 'Heritage' },
  ];

  return (
    <div className="space-y-10">
      <p className="text-lg">Investing in Karachi requires localized knowledge. The city is expanding, and sectors like <strong>Scheme 33</strong> are becoming the new focus for medium-range investors, while <strong>DHA Phase 8</strong> remains the king of high-end ROI.</p>

      <div className="p-10 glass border border-primary/20 rounded-[3rem] space-y-8">
        <h3 className="text-2xl font-black font-headline text-center italic">Karachi Hotspot Map 2025</h3>
        <div className="relative aspect-video w-full bg-muted/20 rounded-2xl flex items-center justify-center border border-dashed border-primary/20">
          <div className="text-center space-y-4">
            <TrendingUp className="w-16 h-16 text-primary mx-auto opacity-20" />
            <div className="space-y-1">
              <p className="text-sm font-black uppercase tracking-widest">Interactive Investment Map</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto">
                {locations.map(l => (
                  <span key={l.name} className="px-3 py-1 bg-primary text-background text-[10px] font-bold rounded-lg">{l.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {locations.map((loc, i) => (
          <div key={loc.name} className="flex gap-6 items-start p-6 hover:bg-muted/30 transition-colors rounded-2xl border border-transparent hover:border-primary/10">
            <span className="text-4xl font-black font-headline text-primary opacity-20">0{i+1}</span>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h4 className="text-2xl font-black font-headline">{loc.name}</h4>
                <span className="text-[10px] font-black uppercase tracking-widest bg-secondary/20 text-secondary px-3 py-0.5 rounded-full">{loc.tag}</span>
              </div>
              <p className="text-muted-foreground">Premium residential zone with top-tier security and proximity to main city landmarks. {loc.name} has seen a 15% value increase in the last quarter.</p>
              <div className="flex gap-4 text-xs font-bold text-primary">
                <span>💰 {loc.price}</span>
                <span>📈 {loc.roi} ROI</span>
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
      <p className="text-lg">With the fluctuating interest rates in Pakistan, many Karachi investors are asking: <strong>Is real estate still better than a savings account?</strong> We compare the ROI and risk of Karachi property against bank deposits.</p>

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
              <td className="p-6 text-green-500 font-bold">18% - 25% (Capital + Rental)</td>
              <td className="p-6 text-red-500">12% - 16% (Taxable)</td>
            </tr>
            <tr>
              <td className="p-6 bg-muted/20">Risk Factor</td>
              <td className="p-6">Moderate (Location Dependent)</td>
              <td className="p-6">Low (Inflation Risk)</td>
            </tr>
            <tr>
              <td className="p-6 bg-muted/20">Tax Benefits</td>
              <td className="p-6">Wealth Storing, Capital Gains Adjustments</td>
              <td className="p-6">Heavy WHT on profits</td>
            </tr>
            <tr>
              <td className="p-6 bg-muted/20">Ownership</td>
              <td className="p-6">Tangible Asset (Plot/House)</td>
              <td className="p-6">Digital/Paper Currency</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-6">
        <h3 className="text-3xl font-black font-headline italic">The Inflation Hedge</h3>
        <p>In Pakistan, property has historically outpaced inflation. While bank savings lose purchasing power, land in areas like <strong>Bahria Town Karachi</strong> or <strong>DHA</strong> gains value as the currency fluctuates.</p>
        <div className="p-8 bg-primary text-background rounded-[2rem] space-y-4">
          <h4 className="text-xl font-black uppercase tracking-widest italic">STN Expert Verdict</h4>
          <p className="opacity-80">For long-term wealth creation (5+ years), property investment in Karachi is the superior choice. Bank savings are only recommended for short-term liquidity needs.</p>
        </div>
      </div>
    </div>
  );
}
