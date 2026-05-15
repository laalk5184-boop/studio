
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { SocialLinks } from '@/components/SocialLinks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const Footer = () => {
  const [waPhone, setWaPhone] = useState('');
  const [waSubscribed, setWaSubscribed] = useState(false);

  const handleWASubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waPhone) return;
    setWaSubscribed(true);
    toast({
      title: "Subscription Success!",
      description: "You will receive Karachi property alerts on WhatsApp.",
    });
    window.open(`https://wa.me/923423200070?text=I'd like to subscribe to property alerts for number: ${waPhone}`, '_blank');
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px] -mr-96 -mt-96" />
      
      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        {/* 8. WhatsApp Newsletter Section */}
        <div className="glass-dark p-12 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-4xl font-black font-headline italic">WhatsApp <span className="gradient-gold">Alerts</span></h3>
            <p className="text-white/60 font-medium">Be the first to know about DHA & Bahria Town exclusives.</p>
          </div>
          <form onSubmit={handleWASubscribe} className="w-full max-w-md flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="+92 3XX XXXXXXX" 
              className="h-14 bg-white/5 border-white/10 rounded-xl text-lg text-white" 
              value={waPhone}
              onChange={(e) => setWaPhone(e.target.value)}
            />
            <Button type="submit" className="h-14 px-8 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl">
              {waSubscribed ? <CheckCircle2 className="w-6 h-6" /> : <><MessageCircle className="w-5 h-5 mr-2" /> Subscribe</>}
            </Button>
          </form>
        </div>

        <div className="grid lg:grid-cols-4 gap-16">
          <div className="lg:col-span-2 space-y-10">
            <Logo />
            <p className="text-white/60 text-lg max-w-md font-medium leading-relaxed italic">
              "STN Estate: Redefining real estate excellence in Karachi. From the golden sands of Clifton to the prime phases of DHA."
            </p>
            <div className="pt-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-8">Connect With Us</h4>
              <SocialLinks />
            </div>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Elite Regions</h4>
            <ul className="space-y-4 text-sm font-black opacity-80">
              <li><Link href="/marketplace" className="hover:text-secondary transition-colors">DHA Karachi Phase 1-8</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Bahria Town Karachi</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Emaar Oceanfront</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Clifton & PECHS</Link></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Consultation</h4>
            <div className="space-y-6">
              <p className="text-3xl font-black tracking-tighter hover:text-secondary transition-colors cursor-pointer">+92 342 3200070</p>
              <p className="text-sm opacity-60 font-medium">DHA Phase 6, Karachi Headquarters</p>
              <Button asChild className="w-full bg-primary-foreground text-primary font-black rounded-xl hover:bg-secondary hover:text-background h-12">
                <Link href="/contact">Request Valuation</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
        <span>© 2025 STN ESTATE (KARACHI). ALL RIGHTS RESERVED.</span>
        <div className="flex flex-wrap justify-center gap-10">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          <Link href="/refund" className="hover:text-white">Refund</Link>
        </div>
      </div>
    </footer>
  );
};
