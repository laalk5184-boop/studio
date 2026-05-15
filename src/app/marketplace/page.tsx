
"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PROPERTIES, Property } from '@/app/data/mock-data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  Grid, 
  Map as MapIcon, 
  ChevronDown, 
  Heart, 
  Home, 
  X,
  Star
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from 'next/image';
import { Footer } from '@/components/Footer';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'area';

export default function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const filtered = useMemo(() => {
    let result = PROPERTIES.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'All' || p.type === typeFilter;
      return matchSearch && matchType;
    });

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'area') {
      result.sort((a, b) => {
        const areaA = parseInt(a.area) || 0;
        const areaB = parseInt(b.area) || 0;
        return areaB - areaA;
      });
    } else {
      result.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return result;
  }, [search, typeFilter, sortBy]);

  const sortLabels: Record<SortOption, string> = {
    'newest': 'Newest First',
    'price-low': 'Price: Low to High',
    'price-high': 'Price: High to Low',
    'area': 'Largest Area'
  };

  const FilterContent = () => (
    <div className="space-y-10">
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-widest text-primary">Location</h4>
        <div className="flex flex-col gap-2">
          <Badge className="bg-primary text-background justify-center py-2 rounded-xl font-bold">Karachi (Active)</Badge>
          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest text-center mt-2">Serving Only Karachi</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-widest text-primary">Property Type</h4>
        <div className="flex flex-wrap gap-2">
          {['All', 'House', 'Villa', 'Apartment', 'Plot', 'Commercial'].map(type => (
            <Badge 
              key={type} 
              onClick={() => setTypeFilter(type)}
              className={`cursor-pointer px-4 py-2 rounded-lg text-sm transition-all ${typeFilter === type ? 'bg-primary text-background' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            >
              {type}
            </Badge>
          ))}
        </div>
      </div>

      <div className="p-8 rounded-[2rem] bg-primary/10 border border-primary/20 space-y-6">
        <h3 className="text-2xl font-black font-headline">Karachi Expert Advice</h3>
        <p className="text-muted-foreground text-sm font-medium">Connect with our top regional experts for a free Karachi property consultation.</p>
        <Link href="/contact" className="block">
          <Button className="w-full bg-primary text-background font-black rounded-xl h-12">Contact Agent</Button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center gap-8">
          <Logo />
          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <Input 
              placeholder="Search Karachi properties (e.g. DHA Phase 8, Bahria)..." 
              className="pl-12 h-12 rounded-full border-primary/20 bg-background/50 text-lg" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="xl:hidden rounded-full border-primary/20 hover:border-primary">
                  <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-background border-r border-primary/10">
                <SheetHeader className="mb-8">
                  <SheetTitle className="font-headline font-black text-2xl uppercase italic">Filters</SheetTitle>
                </SheetHeader>
                <FilterContent />
              </SheetContent>
            </Sheet>
            
            <div className="hidden sm:flex bg-muted rounded-full p-1">
              <Button 
                variant={viewMode === 'grid' ? 'default' : 'ghost'} 
                size="sm" 
                className={`rounded-full px-4 ${viewMode === 'grid' ? 'bg-primary text-background' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4 mr-2" /> Grid
              </Button>
              <Button 
                variant={viewMode === 'map' ? 'default' : 'ghost'} 
                size="sm" 
                className={`rounded-full px-4 ${viewMode === 'map' ? 'bg-primary text-background' : ''}`}
                onClick={() => setViewMode('map')}
              >
                <MapIcon className="w-4 h-4 mr-2" /> Map
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-6 py-12 flex gap-12 flex-1">
        {/* Sidebar Filters */}
        <aside className="w-80 hidden xl:block shrink-0">
          <FilterContent />
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-black font-headline">{filtered.length} Karachi Properties <span className="text-primary">Found</span></h1>
            <div className="flex items-center gap-4 text-sm font-bold text-muted-foreground">
              Sort by: 
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-foreground font-black uppercase tracking-widest text-xs">
                    {sortLabels[sortBy]} <ChevronDown className="ml-2 w-4 h-4 text-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-background border-primary/10">
                  {Object.entries(sortLabels).map(([key, label]) => (
                    <DropdownMenuItem 
                      key={key} 
                      onClick={() => setSortBy(key as SortOption)}
                      className="font-bold hover:text-primary transition-colors cursor-pointer"
                    >
                      {label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 2xl:grid-cols-3 gap-8">
              {filtered.map(prop => (
                <PropertyItem key={prop.id} property={prop} />
              ))}
            </div>
          ) : (
            <div className="relative h-[70vh] rounded-[2rem] overflow-hidden bg-muted/20 border border-primary/10 flex items-center justify-center group">
              <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1920')] bg-cover grayscale" />
              <div className="relative z-10 text-center space-y-4 max-w-md mx-auto p-8 glass rounded-3xl">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 floating">
                  <MapPin className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-black font-headline italic">Karachi GIS View</h3>
                <p className="text-muted-foreground">Currently displaying {filtered.length} property clusters in Karachi hotspots: DHA, Bahria, and Clifton.</p>
                <Button onClick={() => setViewMode('grid')} className="bg-primary text-background font-black rounded-xl">Switch to Grid View</Button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function PropertyItem({ property }: { property: Property }) {
  return (
    <Link href={`/property/${property.id}`} className="group block h-full">
      <Card className="glass border-primary/10 overflow-hidden h-full tilt-card">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={property.image} alt={property.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute top-4 left-4">
            <Badge className="bg-primary text-background font-black uppercase">Karachi</Badge>
          </div>
          <button 
            onClick={(e) => { e.preventDefault(); }}
            className="absolute top-4 right-4 p-2 bg-background/50 backdrop-blur rounded-full text-white hover:text-primary transition-colors z-10"
          >
            <Heart className="w-5 h-5" />
          </button>
          <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent">
            <p className="text-primary font-black text-2xl">PKR {(property.price / 10000000).toFixed(2)} Cr</p>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <h3 className="text-xl font-black font-headline group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
            <p className="text-muted-foreground flex items-center text-xs font-bold uppercase tracking-widest"><MapPin className="w-4 h-4 mr-1 text-primary" /> {property.location}</p>
          </div>
          
          {/* Rating Section */}
          <div className="flex items-center gap-1 group/rating">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 transition-all duration-300 ${i < Math.floor(property.rating) ? 'fill-accent text-accent group-hover/rating:scale-110 group-hover/rating:drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]' : 'text-muted'}`} 
                />
              ))}
            </div>
            <span className="text-sm font-black text-foreground ml-2">{property.rating}</span>
            <span className="text-[10px] text-muted-foreground font-bold ml-1">({property.reviews} reviews)</span>
          </div>

          <div className="flex gap-6 pt-4 border-t border-primary/5 text-xs font-black uppercase tracking-[0.1em] text-muted-foreground">
            <div className="flex items-center gap-1"><Home className="w-4 h-4 text-primary" /> {property.beds}B</div>
            <div className="flex items-center gap-1"><X className="w-4 h-4 text-primary" /> {property.baths}B</div>
            <div className="flex items-center gap-1"> {property.area}</div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
