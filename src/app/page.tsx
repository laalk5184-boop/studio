
"use client";

import React, { useState, useEffect } from 'react';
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
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import { TypingEffect } from '@/components/TypingEffect';
import { PROPERTIES, AGENTS, Property } from '@/app/data/mock-data';
import { TrustCounters } from '@/components/TrustCounters';
import { toast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    const saved = localStorage.getItem('unique_favs');
    if (saved) setFavorites(JSON.parse(saved));
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('unique_favs', JSON.stringify(newFavs));
    toast({
      title: favorites.includes(id) ? "Removed from Favorites" : "Added to Favorites",
      description: "You can view your favorites in your dashboard soon.",
    });
  };

  const featuredProperties = PROPERTIES.filter(p => p.featured).slice(0, 6);

  return (
    <main className="relative min-h-screen">
      <Toaster />
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/"><Logo /></Link>

          <div className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            <Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
            <Link href="/agents" className="hover:text-primary transition-colors">Agents</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Insights</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="/list-property">
              <Button className="bg-primary text-background font-black rounded-full px-8 hover:scale-105 transition-transform">
                <Plus className="w-4 h-4 mr-2" /> List Property
              </Button>
            </Link>
          </div>

          <button className="lg:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Home" 
            fill 
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-10">
          <Badge className="bg-primary/20 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-[0.2em] font-bold">
            Pakistan's Most Trusted Property Platform
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline leading-[1.1] tracking-tight">
            The Smart Way to <br />
            <TypingEffect words={['Buy', 'Sell', 'Rent', 'Invest']} />
          </h1>
          
          <div className="glass max-w-4xl mx-auto p-2 rounded-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-background/50 rounded-xl">
              <MapPin className="text-primary w-5 h-5 mr-3" />
              <Input placeholder="Search City, Area, or Society..." className="border-none bg-transparent focus-visible:ring-0 text-lg h-14" />
            </div>
            <div className="flex-1 flex items-center px-4 bg-background/50 rounded-xl">
              <Home className="text-primary w-5 h-5 mr-3" />
              <select className="bg-transparent w-full text-lg h-14 focus:outline-none appearance-none">
                <option>All Property Types</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Plot</option>
              </select>
            </div>
            <Link href="/marketplace" className="w-full md:w-auto">
              <Button size="lg" className="w-full h-14 px-10 bg-primary text-background font-black rounded-xl text-lg hover:scale-95 transition-transform">
                <Search className="w-5 h-5 mr-2" /> Search
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Slider */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex justify-between items-end">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">Featured <span className="gradient-gold">Deals</span></h2>
              <p className="text-muted-foreground text-xl">Handpicked premium properties for elite investors.</p>
            </div>
            <Link href="/marketplace">
              <Button variant="link" className="text-primary font-bold gap-2 text-lg group">
                Browse Marketplace <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} isFavorite={favorites.includes(prop.id)} onToggleFav={() => toggleFavorite(prop.id)} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Stats (Parallax) */}
      <section className="py-32 relative parallax-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920)' }}>
        <div className="absolute inset-0 bg-background/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <TrustCounters />
          <div className="grid md:grid-cols-3 gap-12 mt-24">
            <TrustItem icon={ShieldCheck} title="100% Verified" desc="Every listing is strictly audited for documentation and legal status." />
            <TrustItem icon={TrendingUp} title="Market Insights" desc="Real-time data for Pakistan's most volatile property sectors." />
            <TrustItem icon={Users} title="Top Tier Agents" desc="Direct access to the capital's most successful deal makers." />
          </div>
        </div>
      </section>

      {/* Agent Directory Preview */}
      <section className="py-32 bg-muted/20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black font-headline leading-tight">Elite <span className="gradient-gold">Agents</span> Ready to Serve</h2>
            <p className="text-xl text-muted-foreground">Work with the top 1% of Pakistani real estate consultants. Expert valuation, negotiation, and legal handling guaranteed.</p>
            <div className="flex flex-col gap-6">
              {AGENTS.map(agent => (
                <div key={agent.id} className="glass p-4 rounded-2xl flex items-center gap-6 group hover:border-primary/50 transition-all cursor-pointer">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                    <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-lg">{agent.name}</h4>
                    <p className="text-muted-foreground text-sm uppercase font-bold tracking-widest">{agent.company}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-primary" /> {agent.rating}
                  </div>
                </div>
              ))}
            </div>
            <Link href="/agents">
              <Button size="lg" className="bg-primary text-background font-black rounded-xl px-10">View Full Directory</Button>
            </Link>
          </div>
          <div className="flex-1 relative aspect-square w-full max-w-lg">
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl animate-pulse" />
            <div className="relative h-full w-full rounded-[3rem] overflow-hidden border-2 border-primary/10">
              <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" alt="Agent Meeting" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background pt-24 pb-12 px-6 border-t border-primary/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 space-y-8">
            <Logo />
            <p className="text-muted-foreground max-w-md text-lg italic">"Redefining real estate excellence across Pakistan. From Karachi's skyline to Islamabad's lush valleys, we bring you the unique."</p>
            <div className="flex gap-4">
              <Button size="icon" variant="outline" className="rounded-full hover:bg-primary transition-colors"><Phone className="w-5 h-5" /></Button>
              <Button size="icon" variant="outline" className="rounded-full hover:bg-primary transition-colors"><MessageSquare className="w-5 h-5" /></Button>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-black uppercase tracking-widest text-primary">Explore</h4>
            <ul className="space-y-3 text-muted-foreground font-bold">
              <li><Link href="/marketplace" className="hover:text-primary transition-colors">Buy Property</Link></li>
              <li><Link href="/marketplace" className="hover:text-primary transition-colors">Rentals</Link></li>
              <li><Link href="/agents" className="hover:text-primary transition-colors">Find Agent</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Market Insights</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-black uppercase tracking-widest text-primary">Contact Us</h4>
            <div className="space-y-2 text-muted-foreground font-medium">
              <p>Plot 58C, DHA Phase 8, Karachi</p>
              <p>support@uniqueproperty.pk</p>
              <p className="text-white font-black text-xl">+92 342 3200070</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-bold text-muted-foreground uppercase tracking-widest">
          <span>© 2024 Unique Property (Pakistan). All Rights Reserved.</span>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

      {/* Floating Actions */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <a href="https://wa.me/923423200070" target="_blank" className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform floating">
          <MessageSquare className="w-8 h-8" />
        </a>
      </div>
    </main>
  );
}

function PropertyCard({ property, isFavorite, onToggleFav }: { property: Property, isFavorite: boolean, onToggleFav: () => void }) {
  return (
    <Card className="tilt-card glass border-primary/10 overflow-hidden group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={property.image} alt={property.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-4 left-4 flex gap-2">
          {property.featured && <Badge className="bg-primary text-background font-black uppercase">Featured</Badge>}
          <Badge variant="secondary" className="bg-background/80 backdrop-blur font-bold uppercase">{property.type}</Badge>
        </div>
        <button onClick={(e) => { e.preventDefault(); onToggleFav(); }} className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur transition-all ${isFavorite ? 'bg-red-500 text-white' : 'bg-background/50 text-white hover:bg-white hover:text-red-500'}`}>
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-primary font-black text-2xl">PKR {(property.price / 10000000).toFixed(2)} Crore</p>
        </div>
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-black font-headline group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
          <p className="text-muted-foreground flex items-center text-sm font-bold"><MapPin className="w-4 h-4 mr-1 text-primary" /> {property.location}, {property.city}</p>
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-primary/10 text-sm font-black uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-1"><Home className="w-4 h-4 text-primary" /> {property.beds} Bed</div>
          <div className="flex items-center gap-1"><X className="w-4 h-4 text-primary" /> {property.baths} Bath</div>
          <div className="flex items-center gap-1"><TrendingUp className="w-4 h-4 text-primary" /> {property.area}</div>
        </div>
        <Link href={`/property/${property.id}`}>
          <Button className="w-full mt-4 bg-transparent border-2 border-primary/20 text-foreground font-black hover:bg-primary hover:text-background rounded-xl">View Details</Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function TrustItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="text-center space-y-4 p-8 glass rounded-[2rem] border-primary/10 hover:border-primary transition-colors group">
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-primary transition-colors">
        <Icon className="w-8 h-8 text-primary group-hover:text-background" />
      </div>
      <h4 className="text-2xl font-black font-headline tracking-tight">{title}</h4>
      <p className="text-muted-foreground text-sm font-medium">{desc}</p>
    </div>
  );
}
