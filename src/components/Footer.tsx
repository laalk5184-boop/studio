"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { SocialLinks } from '@/components/SocialLinks';

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-16 mb-20">
        <div className="lg:col-span-2 space-y-8">
          <Logo />
          <p className="text-primary-foreground/60 text-lg max-w-md font-medium leading-relaxed italic">
            "Redefining real estate excellence in Karachi. From the golden sands of Clifton to the prime phases of DHA."
          </p>
          <div className="pt-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-6">Connect With Us</h4>
            <SocialLinks />
          </div>
        </div>
        <div className="space-y-6">
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Regions</h4>
          <ul className="space-y-3 text-sm font-bold opacity-80">
            <li><Link href="/marketplace" className="hover:text-secondary transition-colors">DHA Karachi</Link></li>
            <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Bahria Town</Link></li>
            <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Clifton</Link></li>
            <li><Link href="/marketplace" className="hover:text-secondary transition-colors">Emaar Oceanfront</Link></li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Karachi Office</h4>
          <div className="space-y-4">
            <p className="text-3xl font-black tracking-tighter hover:text-secondary transition-colors cursor-pointer">+92 342 3200070</p>
            <p className="text-sm opacity-60 font-medium">DHA Phase 6, Karachi, Pakistan</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
        <span>© 2025 STN ESTATE (KARACHI). ALL RIGHTS RESERVED.</span>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
          <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
        </div>
      </div>
    </footer>
  );
};
