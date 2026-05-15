"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Search, 
  MapPin, 
  Home, 
  ArrowRight, 
  Phone, 
  MessageSquare, 
  Heart,
  TrendingUp,
  ShieldCheck,
  Users,
  Star,
  ChevronRight,
  Menu,
  X,
  Plus,
  ArrowUpRight,
  Sparkles,
  Building2,
  Gem
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import { TypingEffect } from '@/components/TypingEffect';
import { PROPERTIES } from '@/app/data/mock-data';
import { TrustCounters } from '@/components/TrustCounters';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { toast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

interface HeroParticle {
  left: string;
  width: string;
  height: string;
  top: string;
  duration: string;
}

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [heroParticles, setHeroParticles] = useState<HeroParticle[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const saved = localStorage.getItem('unique_favs');
    if (saved) setFavorites(JSON.parse(saved));

    // Hydration-safe particle generation
    const generatedParticles = Array.from({ length: 15 }).map(() => ({
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      top: `${Math.random() * 100}%`,
      duration: `${Math.random() * 10 + 10}s`
    }));
    setHeroParticles(generatedParticles);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('unique_favs', JSON.stringify(newFavs));
    toast({
      title: favorites.includes(id) ? "Removed from Favorites" : "Added to Favorites",
      description: "Saved to your exclusive collection.",
    });
  };

  const featuredProperties = PROPERTIES.filter(p => p.featured).slice(0, 6);

  return (
    <main className="relative min-h-screen bg-background selection:bg-primary/30">
      <Toaster />
      
      {/* Premium Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/"><Logo /></Link>

          <div className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-[0.2em]">
            <Link href="/marketplace" className="hover:text-primary transition-all duration-300 relative group">
              Marketplace
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/agents" className="hover:text-primary transition-all duration-300 relative group">
              Agents
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/blog" className="hover:text-primary transition-all duration-300 relative group">
              Insights
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="hover:text-primary transition-all duration-300 relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/list-property">
              <Button className="bg-primary text-background font-black rounded-full px-8 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/20 pulse-hover">
                List Property
              </Button>
            </Link>
          </div>

          <Button variant="ghost" size="icon" className="lg:hidden text-foreground">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </nav>

      {/* Apple-Style Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
            alt="Elite Architecture" 
            fill 
            className="object-cover hero-zoom brightness-[0.6] grayscale-[0.2]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {heroParticles.map((particle, i) => (
            <div 
              key={i} 
              className="particle" 
              style={{ 
                left: particle.left, 
                width: particle.width,
                height: particle.height,
                top: particle.top,
                '--duration': particle.duration 
              } as any}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto space-y-12">
          <div className="reveal">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-8 py-2 rounded-full uppercase tracking-[0.3em] font-black text-[10px] mb-8">
              <Sparkles className="w-3 h-3 mr-2 animate-pulse" />
              Pakistan's Premier Real Estate
            </Badge>
          </div>
          <h1 className="reveal text-7xl md:text-9xl font-black font-headline leading-none tracking-tighter text-white drop-shadow-2xl">
            Find Your <br />
            <TypingEffect words={['Dream Home', 'Ideal Plot', 'Elite Villa', 'Investment']} />
          </h1>
          
          <div className="reveal glass max-w-4xl mx-auto p-3 rounded-[2.5rem] flex flex-col md:flex-row gap-3 shadow-2xl">
            <div className="flex-[1.5] flex items-center px-6 bg-background/40 rounded-[2rem] border border-white/10">
              <MapPin className="text-primary w-5 h-5 mr-4" />
              <Input placeholder="DHA, Bahria Town, Gulberg..." className="border-none bg-transparent focus-visible:ring-0 text-lg h-16 placeholder:text-muted-foreground/60" />
            </div>
            <div className="flex-1 flex items-center px-6 bg-background/40 rounded-[2rem] border border-white/10">
              <Home className="text-primary w-5 h-5 mr-4" />
              <select className="bg-transparent w-full text-lg h-16 focus:outline-none appearance-none cursor-pointer">
                <option>Luxury Villa</option>
                <option>Modern Appartment</option>
                <option>Commercial Space</option>
                <option>Residential Plot</option>
              </select>
            </div>
            <Link href="/marketplace" className="w-full md:w-auto">
              <Button size="lg" className="w-full h-16 px-12 bg-primary text-background font-black rounded-[2rem] text-lg hover:scale-95 transition-all duration-300 shadow-xl shadow-primary/30">
                <Search className="w-6 h-6 mr-2" /> Explore
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="reveal flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black font-headline tracking-tighter italic">Featured <span className="gradient-gold">Collections</span></h2>
              <p className="text-muted-foreground text-xl max-w-xl">Curated elite properties representing the absolute pinnacle of Pakistani craftsmanship.</p>
            </div>
            <Link href="/marketplace">
              <Button variant="outline" className="rounded-full h-14 px-10 border-primary/20 hover:border-primary transition-all group">
                Browse Full Catalog <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProperties.map((prop) => (
              <div key={prop.id} className="reveal">
                <PropertyCard property={prop} isFavorite={favorites.includes(prop.id)} onToggleFav={() => toggleFavorite(prop.id)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Services */}
      <section className="py-32 bg-muted/30 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="reveal text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-5xl font-black font-headline tracking-tight">Our <span className="gradient-gold">Exclusive</span> Services</h2>
            <p className="text-muted-foreground text-lg">Bespoke real estate solutions tailored for the sophisticated investor and homeowner.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="reveal"><ServiceCard title="Strategic Buy" icon={Building2} description="Expert consultation and acquisition of high-yield properties in prime sectors." /></div>
            <div className="reveal"><ServiceCard title="Seamless Sell" icon={TrendingUp} description="Luxury marketing and negotiation to secure the highest market valuation." /></div>
            <div className="reveal"><ServiceCard title="Elite Rentals" icon={Gem} description="Premium residential and commercial leasing management for high-net-worth clients." /></div>
            <div className="reveal"><ServiceCard title="ROI Invest" icon={TrendingUp} description="Data-driven investment strategies for long-term capital appreciation." /></div>
          </div>
        </div>
      </section>

      {/* Trust & Performance Section (Dark Parallax) */}
      <section className="py-40 relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920" 
            alt="Metropolis" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="reveal mb-24"><TrustCounters /></div>
          <div className="grid md:grid-cols-3 gap-16">
            <TrustItem icon={ShieldCheck} title="Verified Integrity" desc="100% legal document verification and strict background audits for every single listing." />
            <TrustItem icon={TrendingUp} title="Market Alpha" desc="Exclusive real-time market insights and sector analysis available only to our elite club." />
            <TrustItem icon={Users} title="Concierge Support" desc="Dedicated 24/7 personal relationship managers for all your property requirements." />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="reveal text-center space-y-4">
            <h2 className="text-5xl font-black font-headline italic">Voices of <span className="gradient-gold">Trust</span></h2>
            <p className="text-muted-foreground text-xl">What our esteemed clientele has to say about the Unique Property experience.</p>
          </div>
          <div className="reveal"><TestimonialCarousel /></div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-slate-950 text-white pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -mr-64 -mt-64" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-20 mb-32 relative z-10">
          <div className="lg:col-span-2 space-y-10">
            <Logo className="scale-125 origin-left" />
            <p className="text-slate-400 text-xl max-w-md italic leading-relaxed">
              "Redefining real estate excellence across Pakistan. From Karachi's skyline to Islamabad's lush valleys, we bring you the unique."
            </p>
            <div className="flex gap-6">
              <Button size="icon" variant="outline" className="rounded-full w-14 h-14 border-white/10 hover:bg-primary hover:text-background transition-all">
                <Phone className="w-6 h-6" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full w-14 h-14 border-white/10 hover:bg-primary hover:text-background transition-all">
                <MessageSquare className="w-6 h-6" />
              </Button>
            </div>
          </div>
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Discover</h4>
            <ul className="space-y-4 text-slate-300 font-bold text-sm">
              <li><Link href="/marketplace" className="hover:text-primary transition-colors">Premium Listings</Link></li>
              <li><Link href="/agents" className="hover:text-primary transition-colors">Elite Consultants</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Market Reports</Link></li>
              <li><Link href="/list-property" className="hover:text-primary transition-colors">Seller Portal</Link></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Location</h4>
            <div className="space-y-4 text-slate-400 font-medium">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /> DHA Phase 8, Karachi, PK</p>
              <p className="flex items-center gap-3"><MessageSquare className="w-5 h-5 text-primary" /> support@uniqueproperty.pk</p>
              <p className="text-4xl font-black text-white mt-8 tracking-tighter">+92 342 3200070</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-black uppercase tracking-[0.4em] text-slate-500">
          <span>© 2024 UNIQUE PROPERTY (PK). EXCELLENCE IN EVERY DEAL.</span>
          <div className="flex gap-12">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

      {/* Minimal Floating Actions */}
      <div className="fixed bottom-10 right-10 z-50">
        <a href="https://wa.me/923423200070" target="_blank" className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-3xl hover:scale-110 transition-transform pulse-hover">
          <MessageSquare className="w-8 h-8" />
        </a>
      </div>
    </main>
  );
}

function PropertyCard({ property, isFavorite, onToggleFav }: { property: any, isFavorite: boolean, onToggleFav: () => void }) {
  return (
    <Card className="tilt-card glass-dark dark group rounded-[2rem] overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image 
          src={property.image} 
          alt={property.title} 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110" 
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-6 left-6 flex gap-3">
          {property.featured && <Badge className="bg-primary text-background font-black text-[10px] uppercase tracking-widest px-4">Elite</Badge>}
          <Badge className="bg-white/10 backdrop-blur-md text-white border-white/10 text-[10px] uppercase tracking-widest px-4">{property.type}</Badge>
        </div>
        <button 
          onClick={(e) => { e.preventDefault(); onToggleFav(); }} 
          className={`absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white hover:text-red-500'}`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-slate-950 to-transparent">
          <p className="text-primary font-black text-3xl tracking-tighter">PKR {(property.price / 10000000).toFixed(2)} Cr</p>
        </div>
      </div>
      <CardContent className="p-8 space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-black font-headline text-white group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
          <p className="text-slate-400 flex items-center text-xs font-bold uppercase tracking-widest"><MapPin className="w-4 h-4 mr-2 text-primary" /> {property.location}, {property.city}</p>
        </div>
        <div className="flex justify-between items-center py-6 border-y border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          <div className="flex items-center gap-2"><Home className="w-4 h-4 text-primary" /> {property.beds} Bed</div>
          <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-primary" /> {property.baths} Bath</div>
          <div className="flex items-center gap-2"> {property.area}</div>
        </div>
        <Link href={`/property/${property.id}`}>
          <Button className="w-full h-14 bg-white/5 hover:bg-primary hover:text-background text-white font-black rounded-2xl transition-all duration-300 group/btn">
            View Listing <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function TrustItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="text-center space-y-6 group">
      <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto transition-all duration-500 group-hover:bg-primary group-hover:rotate-12 group-hover:scale-110">
        <Icon className="w-10 h-10 text-primary group-hover:text-background transition-colors" />
      </div>
      <div className="space-y-2">
        <h4 className="text-3xl font-black font-headline text-white tracking-tight">{title}</h4>
        <p className="text-slate-400 text-sm font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
