
"use client";

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, TrendingUp, Gem, Users, Building2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-24">
      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-7xl font-black font-headline tracking-tighter italic">About <span className="gradient-gold">STN Estate</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Founded on the principles of integrity and excellence, STN Estate has emerged as Karachi's leading authority in elite property consulting. Specializing in high-yield assets across DHA, Clifton, and Bahria Town, we provide data-backed strategies for the modern investor.
            </p>
            <div className="flex gap-4">
              <Link href="/contact"><Button className="h-14 px-10 bg-primary text-background font-black rounded-xl">Meet Our Consultants</Button></Link>
              <Link href="/marketplace"><Button variant="outline" className="h-14 px-10 rounded-xl font-black">Browse 2026 Inventory</Button></Link>
            </div>
          </div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-primary/10 shadow-2xl">
            <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" alt="STN Office" fill className="object-cover" />
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-3 gap-12">
          <div className="p-12 glass rounded-[3rem] space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-3xl font-black font-headline">Unmatched Integrity</h3>
            <p className="text-muted-foreground font-medium">Every transaction in 2026 is backed by rigorous legal verification and a commitment to transparency.</p>
          </div>
          <div className="p-12 glass rounded-[3rem] space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-3xl font-black font-headline">Predictive Analysis</h3>
            <p className="text-muted-foreground font-medium">We don't just follow trends; we predict them. Our 2026 ROI models are the gold standard in Karachi.</p>
          </div>
          <div className="p-12 glass rounded-[3rem] space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-3xl font-black font-headline">Client-Centric</h3>
            <p className="text-muted-foreground font-medium">Your portfolio is our priority. We offer bespoke solutions for domestic and overseas clients alike.</p>
          </div>
        </section>

        {/* History/Stats */}
        <section className="bg-primary text-background rounded-[4rem] p-16 grid md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <h4 className="text-5xl font-black gradient-gold italic">10+</h4>
            <p className="text-xs uppercase tracking-widest font-bold opacity-60">Years in Karachi</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-black gradient-gold italic">PKR 50B+</h4>
            <p className="text-xs uppercase tracking-widest font-bold opacity-60">Assets Managed</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-black gradient-gold italic">1200+</h4>
            <p className="text-xs uppercase tracking-widest font-bold opacity-60">Happy Families</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-black gradient-gold italic">100%</h4>
            <p className="text-xs uppercase tracking-widest font-bold opacity-60">Legal Compliance</p>
          </div>
        </section>

        {/* Local Expertise */}
        <section className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-6xl font-black font-headline tracking-tighter italic">Karachi <span className="gradient-gold">Regional Experts</span></h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">Specialized teams for the city's most prestigious micro-markets.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <RegionCard name="DHA Specialist" area="Phases 1-8 Extension" icon={Building2} />
            <RegionCard name="Bahria Specialist" area="Precincts 1-50" icon={MapPin} />
            <RegionCard name="Waterfront Specialist" area="Emaar & Clifton" icon={Gem} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function RegionCard({ name, area, icon: Icon }: { name: string, area: string, icon: any }) {
  return (
    <div className="p-10 glass border-primary/10 rounded-[3rem] text-center space-y-6 group hover:border-primary transition-all">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h4 className="text-2xl font-black font-headline">{name}</h4>
      <p className="text-muted-foreground font-bold text-sm uppercase tracking-widest">{area}</p>
    </div>
  );
}
