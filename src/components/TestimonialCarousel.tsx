
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const reviews = [
  {
    name: "Syed Nadeem",
    text: "Nice and fair property dealers. They provide excellent opportunities for investment and are very professional in their response.",
    rating: 5,
    role: "Local Guide",
    avatar: PlaceHolderImages.find(img => img.id === 'client-1')?.imageUrl
  },
  {
    name: "Umair Zaidi",
    text: "Fair deal good response. Got better opportunities for investment with them. Highly recommended for property matters in Saadi Town.",
    rating: 5,
    role: "Local Guide",
    avatar: PlaceHolderImages.find(img => img.id === 'client-2')?.imageUrl
  },
  {
    name: "Ayesha Khan",
    text: "Professional service and very transparent. They made my first home buying experience smooth and stress-free.",
    rating: 5,
    role: "Investor",
    avatar: PlaceHolderImages.find(img => img.id === 'client-3')?.imageUrl
  }
];

export const TestimonialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {reviews.map((review, i) => (
            <div key={i} className="min-w-full">
              <Card className="glass border-accent/20 mx-4">
                <CardContent className="p-8 md:p-12 text-center relative">
                  <Quote className="absolute top-4 left-4 w-12 h-12 text-accent/10 -z-10" />
                  <div className="flex justify-center mb-6">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-5 h-5 ${idx < review.rating ? 'fill-accent text-accent' : 'text-muted'}`} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-medium mb-8 italic leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="flex flex-col items-center">
                    <Avatar className="w-16 h-16 border-2 border-accent mb-3">
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name[0]}</AvatarFallback>
                    </Avatar>
                    <h4 className="font-bold text-lg">{review.name}</h4>
                    <span className="text-accent text-sm font-medium">{review.role}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full transition-all ${activeIndex === i ? 'bg-accent w-8' : 'bg-muted'}`}
          />
        ))}
      </div>
    </div>
  );
};
