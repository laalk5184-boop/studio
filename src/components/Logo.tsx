
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Logo = ({ className = "" }: { className?: string }) => {
  const logoData = PlaceHolderImages.find(img => img.id === 'stn-logo');
  
  return (
    <Link href="/" className={`inline-block group ${className}`}>
      <div className="flex items-center gap-3">
        <div className="relative animate-logo-in transition-all duration-300 ease-out group-hover:rotate-[5deg] group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]">
          <div className="relative w-[35px] h-[35px] md:w-[50px] md:h-[50px] rounded-full overflow-hidden border border-primary/20">
            <Image 
              src={logoData?.imageUrl || "https://picsum.photos/seed/stn/200/200"} 
              alt="STN Estate" 
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="flex flex-col -space-y-1 animate-logo-in" style={{ animationDelay: '0.1s' }}>
          <span className="text-2xl font-black tracking-tighter gradient-gold italic">
            STN
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted-foreground">
            ESTATE
          </span>
        </div>
      </div>
    </Link>
  );
};
