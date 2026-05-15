"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl font-black font-headline tracking-tighter">Privacy <span className="gradient-gold">Policy</span></h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Last Updated: February 2025</p>
        </header>

        <section className="prose prose-slate prose-lg dark:prose-invert max-w-none space-y-8 font-body">
          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">1. Introduction</h2>
            <p>Welcome to STN Estate. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at our Karachi office.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">2. Information We Collect</h2>
            <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, such as:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name and Contact Data (Phone number, email address).</li>
              <li>Property preferences and requirements.</li>
              <li>Credentials if you register as an agent.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">3. How We Use Your Information</h2>
            <p>We use personal information collected via our website for a variety of business purposes described below:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To facilitate property viewings and consultations in Karachi.</li>
              <li>To send you marketing and promotional communications.</li>
              <li>To respond to your inquiries and offer support.</li>
              <li>To improve our website's performance and user experience.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">4. Data Security</h2>
            <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">5. Your Privacy Rights</h2>
            <p>In some regions, like the European Economic Area, you have rights that allow you greater access to and control over your personal information. You may review, change, or terminate your account at any time by contacting us.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">6. Contact Us</h2>
            <p>If you have questions or comments about this policy, you may visit our Karachi office in DHA Phase 6 or call us at +92 342 3200070.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
