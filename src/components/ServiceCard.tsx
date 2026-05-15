"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon }) => {
  return (
    <div className="group">
      <Card className="tilt-card glass hover:border-primary/40 h-full overflow-hidden transition-all duration-500 rounded-[2rem] border-primary/10">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
          <Icon className="w-32 h-32 text-primary" />
        </div>
        <CardContent className="p-10 flex flex-col items-start gap-6 relative z-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-500 group-hover:rotate-12">
            <Icon className="w-8 h-8 text-primary group-hover:text-background transition-colors" />
          </div>
          <div className="space-y-3">
            <h3 className="text-3xl font-black font-headline tracking-tighter group-hover:text-primary transition-colors italic">
              {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed font-medium">
              {description}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};