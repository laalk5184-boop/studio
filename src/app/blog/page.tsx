
"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { BLOG_POSTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, ArrowRight, TrendingUp } from 'lucide-react';
import Image from 'next/image';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="glass py-6 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/"><Logo /></Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <h1 className="text-6xl font-black font-headline tracking-tighter">Market <span className="gradient-gold">Insights</span></h1>
            <p className="text-xl text-muted-foreground max-w-xl">In-depth analysis of Pakistan's real estate dynamics, investment tips, and sector performance reports.</p>
          </div>
          <div className="hidden md:flex gap-4">
            {['Market Trends', 'Legal Advice', 'Investment', 'Home Decor'].map(cat => (
              <Button key={cat} variant="outline" className="rounded-full border-primary/10 hover:border-primary">{cat}</Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, idx) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className={`glass border-primary/10 overflow-hidden group tilt-card ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                <div className={`relative ${idx === 0 ? 'aspect-[21/9]' : 'aspect-video'} overflow-hidden`}>
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary text-background px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center">
                      <TrendingUp className="w-3 h-3 mr-2" /> Trending
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center text-xs font-black uppercase tracking-widest text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2 text-primary" /> {post.date}
                  </div>
                  <h3 className={`${idx === 0 ? 'text-4xl' : 'text-2xl'} font-black font-headline group-hover:text-primary transition-colors`}>{post.title}</h3>
                  <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  <Button variant="link" className="p-0 text-primary font-black uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform">
                    Read Full Story <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
