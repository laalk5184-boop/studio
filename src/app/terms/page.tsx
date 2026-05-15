"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Scale } from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <Link href="/">
            <Button variant="ghost" className="font-bold"><ArrowLeft className="w-4 h-4 mr-2" /> Back Home</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-20 space-y-12">
        <header className="space-y-4 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Scale className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl font-black font-headline tracking-tighter">Terms & <span className="gradient-gold">Conditions</span></h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Effective Date: February 2025</p>
        </header>

        <section className="prose prose-slate prose-lg dark:prose-invert max-w-none space-y-8 font-body">
          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">1. Agreement to Terms</h2>
            <p>These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity, and STN Estate, concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">2. Intellectual Property Rights</h2>
            <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site and the trademarks, service marks, and logos contained therein are owned or controlled by us or licensed to us.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">3. User Representations</h2>
            <p>By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">4. Prohibited Activities</h2>
            <p>You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">5. Limitation of Liability</h2>
            <p>In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">6. Governing Law</h2>
            <p>These Terms and Conditions and your use of the Site are governed by and construed in accordance with the laws of the Islamic Republic of Pakistan, applicable to agreements made and to be entirely performed within Pakistan.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
