
"use client";

import React, { useEffect, useState, useRef } from 'react';

const stats = [
  { label: 'Happy Clients', value: 100, suffix: '+' },
  { label: 'Years Experience', value: 7, suffix: '+' },
  { label: 'Properties Sold', value: 450, suffix: '+' },
  { label: 'Fair Deals', value: 100, suffix: '%' },
];

export const TrustCounters = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = duration / frameRate;

    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      setCounts(stats.map(s => Math.floor(s.value * progress)));

      if (frame >= totalFrames) {
        setCounts(stats.map(s => s.value));
        clearInterval(interval);
      }
    }, frameRate);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <div ref={sectionRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto py-12">
      {stats.map((stat, idx) => (
        <div key={idx} className="text-center space-y-2">
          <div className="text-4xl md:text-5xl font-black gradient-text font-headline">
            {counts[idx]}{stat.suffix}
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};
