"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function DisclaimerPage() {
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
            <AlertTriangle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl font-black font-headline tracking-tighter">Legal <span className="gradient-gold">Disclaimer</span></h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">STN Estate (Karachi)</p>
        </header>

        <section className="prose prose-slate prose-lg dark:prose-invert max-w-none space-y-8 font-body">
          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">1. General Information</h2>
            <p>The information provided by STN Estate on our website is for general informational purposes only. All information on the Site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">2. Professional Advice Disclaimer</h2>
            <p>The Site cannot and does not contain professional real estate, legal, or financial advice. The real estate information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">3. Property Listings Disclaimer</h2>
            <p>All property listings, including prices, features, and availability in Karachi (DHA, Bahria, Clifton, etc.), are subject to change without notice. While we strive to maintain accurate data, STN Estate does not guarantee the current status of any property shown on this platform.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">4. External Links Disclaimer</h2>
            <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black font-headline text-primary italic">5. Errors and Omissions</h2>
            <p>While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, STN Estate is not responsible for any errors or omissions, or for the results obtained from the use of this information.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
