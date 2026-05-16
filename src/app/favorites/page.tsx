
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PROPERTIES, Property } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, ArrowLeft, Trash2, MapPin, Home, Download, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { Footer } from '@/components/Footer';
import { backupWishlistToJSON } from '@/lib/offline-storage';
import { toast } from '@/hooks/use-toast';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('unique_favs');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const removeFavorite = (id: string) => {
    // Instant removal feedback
    const newFavs = favorites.filter(f => f !== id);
    setFavorites(newFavs);
    localStorage.setItem('unique_favs', JSON.stringify(newFavs));
    toast({
      title: "Removed",
      description: "Property removed from your saved list.",
    });
  };

  const handleExport = () => {
    backupWishlistToJSON(favorites);
    toast({
      title: "Backup Started",
      description: "Your wishlist is being exported as a JSON file.",
    });
  };

  const favoriteProperties = PROPERTIES.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              onClick={handleExport}
              disabled={favorites.length === 0}
              className="font-bold border-primary/20"
            >
              <Download className="w-4 h-4 mr-2" /> Export Backup
            </Button>
            <Link href="/marketplace">
              <Button variant="ghost" className="font-bold"><ArrowLeft className="w-4 h-4 mr-2" /> Marketplace</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 flex-1 w-full">
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <h1 className="text-7xl font-black font-headline tracking-tighter italic">Saved <span className="gradient-gold">Assets</span></h1>
              <p className="text-xl text-muted-foreground flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                Secured offline and locally on your browser.
              </p>
            </div>
          </div>

          {favoriteProperties.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {favoriteProperties.map(prop => (
                <Card key={prop.id} className="glass border-primary/10 overflow-hidden group h-full flex flex-col tilt-card">
                  <div className="relative aspect-video overflow-hidden">
                    <Image 
                      src={prop.image} 
                      alt={prop.title} 
                      fill 
                      className="object-cover" 
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <button 
                      onClick={() => removeFavorite(prop.id)}
                      className="absolute top-4 right-4 p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-8 space-y-4 flex-1 flex flex-col">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black font-headline line-clamp-1">{prop.title}</h3>
                      <p className="text-muted-foreground flex items-center text-xs font-bold uppercase tracking-widest"><MapPin className="w-4 h-4 mr-1 text-primary" /> {prop.location}</p>
                    </div>
                    <p className="text-primary font-black text-2xl">PKR {(prop.price / 10000000).toFixed(2)} Cr</p>
                    <div className="flex gap-6 pt-4 border-t border-primary/5 text-xs font-black uppercase tracking-[0.1em] text-muted-foreground">
                      <div className="flex items-center gap-1"><Home className="w-4 h-4 text-primary" /> {prop.beds}B</div>
                      <div className="flex items-center gap-1"> {prop.area}</div>
                    </div>
                    <Link href={`/property/${prop.id}`} className="mt-auto pt-4">
                      <Button className="w-full bg-primary text-background font-black rounded-xl h-12 hover:scale-[1.02] transition-transform">View Details</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 space-y-8 bg-muted/20 rounded-[3rem] border-2 border-dashed border-primary/10">
              <Heart className="w-20 h-20 text-muted-foreground mx-auto opacity-20" />
              <h3 className="text-3xl font-black font-headline">No saved properties yet</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">Start browsing Karachi's elite marketplace and save your favorites to compare them later.</p>
              <Link href="/marketplace"><Button className="bg-primary text-background font-black px-10 h-14 rounded-xl">Start Browsing</Button></Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
