
"use client";

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PROPERTIES, Property } from '@/app/data/mock-data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, 
  MapPin, 
  Grid, 
  Map as MapIcon, 
  ChevronDown, 
  Heart, 
  Home, 
  Star,
  ArrowRight,
  TrendingUp,
  X
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from 'next/image';
import { Footer } from '@/components/Footer';
import { toast } from '@/hooks/use-toast';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'area';

export default function MarketplacePage() {
  // 1. Search Debouncing State
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // 2. Debounce Search Implementation (300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      // Auto-save search to localStorage
      localStorage.setItem('stn_last_search', searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // 3. Persistent State Restoration
  useEffect(() => {
    const savedFavs = localStorage.getItem('unique_favs');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    
    const savedCompare = localStorage.getItem('stn_compare_ids');
    if (savedCompare) setCompareIds(JSON.parse(savedCompare));

    const lastSearch = localStorage.getItem('stn_last_search');
    if (lastSearch) setSearchTerm(lastSearch);

    const savedType = localStorage.getItem('stn_last_type_filter');
    if (savedType) setTypeFilter(savedType);
  }, []);

  // 4. Highly Optimized Filtering (useMemo)
  const filtered = useMemo(() => {
    let result = PROPERTIES.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                          p.location.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchType = typeFilter === 'All' || p.type === typeFilter;
      return matchSearch && matchType;
    });

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'area') {
      result.sort((a, b) => (parseInt(b.area) || 0) - (parseInt(a.area) || 0));
    } else {
      result.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return result;
  }, [debouncedSearch, typeFilter, sortBy]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      const next = isFav ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem('unique_favs', JSON.stringify(next));
      toast({
        title: isFav ? "Removed from Favorites" : "Added to Favorites",
        description: "Saved to your exclusive collection.",
      });
      return next;
    });
  }, []);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        const next = prev.filter(f => f !== id);
        localStorage.setItem('stn_compare_ids', JSON.stringify(next));
        return next;
      } else {
        if (prev.length >= 3) {
          toast({
            variant: "destructive",
            title: "Limit Reached",
            description: "You can only compare up to 3 properties side-by-side.",
          });
          return prev;
        }
        const next = [...prev, id];
        localStorage.setItem('stn_compare_ids', JSON.stringify(next));
        return next;
      }
    });
  }, []);

  const handleTypeFilterChange = (type: string) => {
    setTypeFilter(type);
    localStorage.setItem('stn_last_type_filter', type);
  };

  const sortLabels: Record<SortOption, string> = {
    'newest': 'Newest First',
    'price-low': 'Price: Low to High',
    'price-high': 'Price: High to Low',
    'area': 'Largest Area'
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center gap-8">
          <Logo />
          <div className="flex-1 max-w-2xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 group-hover:scale-110 transition-transform" />
            <Input 
              placeholder="Search Karachi (e.g. DHA Phase 8, Bahria)..." 
              className="pl-12 h-14 rounded-full border-primary/20 bg-background/50 text-lg focus:ring-primary/20" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-6">
            <Link href="/favorites">
              <Button variant="ghost" className="relative group font-black text-xs uppercase tracking-widest">
                <Heart className={`w-5 h-5 mr-2 ${favorites.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                Saved ({favorites.length})
              </Button>
            </Link>
            <Link href="/compare">
              <Button variant="ghost" className="relative group font-black text-xs uppercase tracking-widest">
                <TrendingUp className="w-5 h-5 mr-2" />
                Compare ({compareIds.length})
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-6 py-12 flex gap-12 flex-1 w-full">
        <aside className="w-80 hidden xl:block shrink-0 space-y-10">
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-primary">Property Type</h4>
            <div className="flex flex-wrap gap-2">
              {['All', 'House', 'Villa', 'Apartment', 'Plot', 'Commercial'].map(type => (
                <button 
                  key={type} 
                  onClick={() => handleTypeFilterChange(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all border ${typeFilter === type ? 'bg-primary text-background border-primary' : 'bg-muted border-transparent hover:border-primary/20'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="p-8 rounded-[2rem] bg-primary/10 border border-primary/20 space-y-6">
             <Badge className="bg-primary text-background">VIP Access</Badge>
             <h3 className="text-2xl font-black font-headline">Karachi Experts</h3>
             <p className="text-muted-foreground text-sm font-medium">Direct access to DHA & Bahria Town acquisition specialists.</p>
             <Link href="/contact" className="block"><Button className="w-full bg-primary text-background font-black rounded-xl h-12">Contact Agent</Button></Link>
          </div>
        </aside>

        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-black font-headline">{filtered.length} Karachi Results</h1>
            <div className="flex items-center gap-6">
               <div className="hidden sm:flex bg-muted rounded-full p-1">
                  <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="sm" className="rounded-full" onClick={() => setViewMode('grid')}><Grid className="w-4 h-4 mr-2" /> Grid</Button>
                  <Button variant={viewMode === 'map' ? 'default' : 'ghost'} size="sm" className="rounded-full" onClick={() => setViewMode('map')}><MapIcon className="w-4 h-4 mr-2" /> Map</Button>
               </div>
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="font-black text-xs uppercase tracking-widest border border-primary/10">
                    Sort: {sortLabels[sortBy]} <ChevronDown className="ml-2 w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {Object.entries(sortLabels).map(([key, label]) => (
                    <DropdownMenuItem key={key} onClick={() => setSortBy(key as SortOption)} className="font-bold cursor-pointer">{label}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 2xl:grid-cols-3 gap-8">
              {filtered.map(prop => (
                <Card key={prop.id} className="glass border-primary/10 overflow-hidden group h-full flex flex-col tilt-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image 
                      src={prop.image} 
                      alt={prop.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-primary text-background font-black uppercase">Karachi</Badge>
                      {prop.featured && <Badge className="bg-secondary text-background font-black">Elite</Badge>}
                    </div>
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <button 
                        onClick={(e) => { e.preventDefault(); toggleFavorite(prop.id); }}
                        className={`p-3 rounded-full backdrop-blur-md transition-all ${favorites.includes(prop.id) ? 'bg-red-500 text-white' : 'bg-background/50 text-white hover:bg-white hover:text-red-500'}`}
                      >
                        <Heart className={`w-5 h-5 ${favorites.includes(prop.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div className="bg-background/80 backdrop-blur-md p-3 rounded-xl border border-white/10">
                        <p className="text-primary font-black text-xl">PKR {(prop.price / 10000000).toFixed(2)} Cr</p>
                      </div>
                      <div className="flex items-center gap-2 bg-background/80 backdrop-blur-md p-2 rounded-lg border border-white/10" onClick={(e) => e.stopPropagation()}>
                        <Checkbox 
                          id={`compare-${prop.id}`} 
                          checked={compareIds.includes(prop.id)} 
                          onCheckedChange={() => toggleCompare(prop.id)}
                          className="border-primary data-[state=checked]:bg-primary"
                        />
                        <label htmlFor={`compare-${prop.id}`} className="text-[9px] font-black uppercase tracking-widest cursor-pointer">Compare</label>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 space-y-4 flex-1 flex flex-col">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-black font-headline group-hover:text-primary transition-colors line-clamp-1">{prop.title}</h3>
                      <p className="text-muted-foreground flex items-center text-xs font-bold uppercase tracking-widest"><MapPin className="w-4 h-4 mr-1 text-primary" /> {prop.location}</p>
                    </div>
                    <div className="flex items-center gap-1 group/rating">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 transition-all duration-300 ${i < Math.floor(prop.rating) ? 'fill-accent text-accent group-hover/rating:scale-110' : 'text-muted'}`} />
                      ))}
                      <span className="text-sm font-black ml-2">{prop.rating}</span>
                    </div>
                    <div className="flex gap-6 pt-4 border-t border-primary/5 text-xs font-black uppercase tracking-[0.1em] text-muted-foreground">
                      <div className="flex items-center gap-1"><Home className="w-4 h-4 text-primary" /> {prop.beds}B</div>
                      <div className="flex items-center gap-1"> {prop.area}</div>
                    </div>
                    <Link href={`/property/${prop.id}`} className="mt-auto">
                      <Button className="w-full h-12 bg-primary text-background font-black rounded-xl hover:scale-105 transition-transform group">
                        View Details <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
             <div className="text-center py-32 space-y-6">
                <Search className="w-20 h-20 text-muted-foreground mx-auto opacity-20" />
                <h3 className="text-3xl font-black font-headline italic">No matches for "{searchTerm}"</h3>
                <p className="text-muted-foreground">Try searching for DHA Phase 8, Bahria, or Clifton.</p>
                <Button onClick={() => setSearchTerm('')} variant="outline" className="rounded-xl font-bold">Clear All Search</Button>
             </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
