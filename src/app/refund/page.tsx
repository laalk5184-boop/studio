"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Undo2 } from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function RefundPage() {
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
            <Undo2 className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl font-black font-headline tracking-tighter">Refund & <span className="gradient-gold">Cancellation</span></h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">STN Estate (Karachi)</p>
        </header>

        <section className="prose prose-slate prose-lg dark:prose-invert max-w-none space-y-8 font-body">
          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">1. Service Overview</h2>
            <p>STN Estate primarily provides real estate brokerage and consultation services in Karachi. Our refund and cancellation policy applies to any digital advertising fees or consultation deposits paid directly to STN Estate.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">2. Consultation Fees</h2>
            <p>Deposits for property consultations or specialized market research reports are refundable if a cancellation request is made at least 48 hours prior to the scheduled appointment.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">3. Listing & Advertising Services</h2>
            <p>For premium property listing services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Full refund: If the request is made within 24 hours of payment and no listing has been published.</li>
              <li>Partial refund (50%): If the listing has been created but not yet promoted.</li>
              <li>No refund: Once the property promotion campaign has started.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">4. Refund Process</h2>
            <p>To request a refund, please email our Karachi finance team or visit our DHA Phase 6 office with your payment receipt. Refunds will be processed within 7-10 working days via the original payment method.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">5. Exceptions</h2>
            <p>Please note that government taxes, stamp duties, and transfer fees paid to DHA or other Karachi regulatory bodies are non-refundable through STN Estate. Users must contact the respective government departments for such matters.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
