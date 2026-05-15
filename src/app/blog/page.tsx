
"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { BLOG_POSTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, ArrowRight, Tag, TrendingUp, ShieldCheck, Gem } from 'lucide-react';
import Image from 'next/image';
import { Footer } from '@/components/Footer';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <Link href="/contact">
            <Button className="bg-primary text-background font-black rounded-full">Request 2026 Valuation</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h1 className="text-7xl font-black font-headline tracking-tighter italic">2026 <span className="gradient-gold">Articles</span></h1>
            <p className="text-xl text-muted-foreground max-w-xl font-medium">The definitive 2026 Karachi real estate guides, market performance reports, and legal updates from STN Estate.</p>
          </div>
          <div className="hidden md:flex gap-4">
            {['2026 Updates', 'Legal Updates', 'Market Trends', 'Investment Guides'].map(cat => (
              <Button key={cat} variant="outline" className="rounded-full border-primary/10 hover:border-primary font-bold">{cat}</Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, idx) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className={`glass border-primary/10 overflow-hidden group h-full flex flex-col tilt-card ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                <div className={`relative ${idx === 0 ? 'aspect-[21/9]' : 'aspect-video'} overflow-hidden`}>
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary text-background px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center">
                      <Tag className="w-3 h-3 mr-2" /> {post.category}
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2 text-primary" /> {post.date}
                  </div>
                  <h3 className={`${idx === 0 ? 'text-5xl' : 'text-3xl'} font-black font-headline tracking-tighter group-hover:text-primary transition-colors leading-tight`}>{post.title}</h3>
                  <p className="text-muted-foreground font-medium line-clamp-3 flex-1">{post.excerpt}</p>
                  <Button variant="link" className="p-0 text-primary font-black uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform h-auto mt-6">
                    Read 2026 Guide <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <section className="grid md:grid-cols-3 gap-8 pt-20 border-t border-primary/10">
          <SidebarFeature icon={TrendingUp} title="2026 Trends" desc="Real-time predictive analysis for DHA Phase 8." />
          <SidebarFeature icon={ShieldCheck} title="Legal Updates" desc="New 2026 biometric verification procedures." />
          <SidebarFeature icon={Gem} title="VVIP Insights" desc="Exclusive investment alerts for premium clients." />
        </section>
      </div>
      <Footer />
    </div>
  );
}

function SidebarFeature({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 glass border-primary/10 rounded-[2rem] flex items-start gap-6 group hover:border-primary transition-all">
       <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-background transition-all">
          <Icon className="w-6 h-6" />
       </div>
       <div className="space-y-1">
          <h4 className="font-black text-xl">{title}</h4>
          <p className="text-sm text-muted-foreground font-medium">{desc}</p>
       </div>
    </div>
  );
}
