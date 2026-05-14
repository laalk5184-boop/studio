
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
    <div className="perspective-1000 group">
      <Card className="tilt-card glass hover:border-accent/40 h-full overflow-hidden transition-all duration-300">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
          <Icon className="w-24 h-24 text-accent" />
        </div>
        <CardContent className="pt-10 pb-12 px-8 flex flex-col items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Icon className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <h3 className="text-2xl font-bold font-headline group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
