
"use client";

import { Building2 } from 'lucide-react';

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 group cursor-pointer ${className}`}>
      <div className="relative w-10 h-10 flex items-center justify-center bg-primary rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
        <Building2 className="text-navy-900 w-6 h-6" />
      </div>
      <div className="flex flex-col -space-y-1">
        <span className="text-2xl font-black tracking-tighter glow-logo gradient-gold">
          UNIQUE
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
          PROPERTY
        </span>
      </div>
    </div>
  );
};
