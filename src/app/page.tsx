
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
  Sparkles,
  Building2,
  Gem,
  ArrowUpRight,
  Calendar,
  Tag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import { TypingEffect } from '@/components/TypingEffect';
import { PROPERTIES, BLOG_POSTS } from '@/app/data/mock-data';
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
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
  const latestArticles = BLOG_POSTS.slice(0, 6);

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-secondary/30">
      <Toaster />
      
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Logo />

          <div className="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em]">
            <Link href="/marketplace" className="hover:text-secondary transition-colors">Marketplace</Link>
            <Link href="/agents" className="hover:text-secondary transition-colors">Agents</Link>
            <Link href="/blog" className="hover:text-secondary transition-colors">Articles</Link>
            <Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link>
            <Link href="/list-property">
              <Button className="bg-primary text-primary-foreground font-black rounded-full px-8 hover:scale-105 transition-all shadow-xl shadow-primary/20 pulse-hover">
                Sell Property
              </Button>
            </Link>
          </div>

          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
            alt="Karachi Mansion" 
            fill 
            className="object-cover hero-zoom brightness-[0.7] grayscale-[0.1]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-background" />
        </div>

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
            <Badge className="bg-secondary/20 text-secondary border-secondary/20 px-6 py-1.5 rounded-full uppercase tracking-[0.3em] font-black text-[9px] mb-8">
              <Sparkles className="w-3 h-3 mr-2 animate-pulse" />
              Karachi's Elite Property Hub
            </Badge>
          </div>
          <h1 className="reveal text-6xl md:text-8xl lg:text-9xl font-black font-headline leading-[0.9] tracking-tighter text-white">
            Elite <br />
            <TypingEffect words={['Karachi Living', 'DHA Estates', 'Clifton Luxury', 'Safe Returns']} />
          </h1>
          
          <div className="reveal glass max-w-4xl mx-auto p-2 rounded-[2.5rem] flex flex-col md:flex-row gap-2 shadow-2xl mt-12 border-white/10">
            <div className="flex-[1.5] flex items-center px-6 bg-white/10 rounded-[2rem]">
              <MapPin className="text-secondary w-5 h-5 mr-4" />
              <Input placeholder="Search Karachi (DHA, Bahria)..." className="border-none bg-transparent focus-visible:ring-0 text-lg h-16 placeholder:text-white/50 text-white" />
            </div>
            <div className="flex-1 flex items-center px-6 bg-white/10 rounded-[2rem]">
              <Home className="text-secondary w-5 h-5 mr-4" />
              <select className="bg-transparent w-full text-lg h-16 focus:outline-none appearance-none cursor-pointer text-white">
                <option className="bg-primary text-white">Luxury Villa</option>
                <option className="bg-primary text-white">Apartment</option>
                <option className="bg-primary text-white">Plot</option>
                <option className="bg-primary text-white">Commercial</option>
              </select>
            </div>
            <Link href="/marketplace" className="w-full md:w-auto">
              <Button size="lg" className="w-full h-16 px-12 bg-secondary text-secondary-foreground font-black rounded-[2rem] text-lg hover:scale-95 transition-all shadow-xl shadow-secondary/30">
                Search
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Properties */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="reveal flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">Karachi <span className="gradient-gold">Exclusives</span></h2>
            <p className="text-muted-foreground text-lg max-w-xl">Hand-picked premium listings from Karachi's most prestigious sectors.</p>
          </div>
          <Link href="/marketplace">
            <Button variant="outline" className="rounded-full h-12 px-8 border-primary/20 hover:border-primary group">
              Explore All <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((prop) => (
            <div key={prop.id} className="reveal">
              <PropertyCard property={prop} isFavorite={favorites.includes(prop.id)} onToggleFav={() => toggleFavorite(prop.id)} />
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-muted/30 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="reveal"><ServiceCard title="DHA Acquisition" icon={ShieldCheck} description="Seamless procurement of high-yield properties in DHA Phase 1-8." /></div>
          <div className="reveal"><ServiceCard title="Bahria Experts" icon={TrendingUp} description="Strategic precinct analysis for high-growth areas in Bahria Karachi." /></div>
          <div className="reveal"><ServiceCard title="Emaar Luxury" icon={Gem} description="Premium waterfront residency management for elite clients." /></div>
          <div className="reveal"><ServiceCard title="Property Valuations" icon={Building2} description="Data-backed appraisals for Karachi's most volatile sectors." /></div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-32 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="reveal mb-24"><TrustCounters /></div>
          <div className="grid md:grid-cols-3 gap-16">
            <TrustItem icon={ShieldCheck} title="Verified Integrity" desc="100% legal document audit for every single Karachi property in our portfolio." />
            <TrustItem icon={TrendingUp} title="Market Mastery" desc="Exclusive real-time pricing analysis for Karachi's prime investment corridors." />
            <TrustItem icon={Users} title="Dedicated Concierge" desc="Personalized portfolio management from Karachi's top 1% realtors." />
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="reveal flex flex-col md:flex-row justify-between items-end gap-8 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">Latest <span className="gradient-gold">Articles</span></h2>
            <p className="text-muted-foreground text-lg max-w-xl italic">Expert insights for buying and selling property in DHA Karachi from STN Estate.</p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="rounded-full h-12 px-8 border-primary/20 hover:border-primary group">
              View All Articles <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {latestArticles.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="glass border-primary/10 overflow-hidden group h-full flex flex-col tilt-card">
                <div className="relative aspect-video overflow-hidden">
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary/80 backdrop-blur-md text-background px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center">
                      <Tag className="w-3 h-3 mr-2" /> {post.category}
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2 text-primary" /> {post.date}
                  </div>
                  <h3 className="text-2xl font-black font-headline tracking-tighter group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                  <p className="text-muted-foreground font-medium line-clamp-3 flex-1">{post.excerpt}</p>
                  <Button variant="link" className="p-0 text-primary font-black uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform h-auto mt-6">
                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <Logo />
            <p className="text-primary-foreground/60 text-lg max-w-md font-medium leading-relaxed italic">
              "Redefining real estate excellence in Karachi. From the golden sands of Clifton to the prime phases of DHA."
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Regions</h4>
            <ul className="space-y-3 text-sm font-bold opacity-80">
              <li><Link href="/marketplace" className="hover:text-secondary">DHA Karachi</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary">Bahria Town</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary">Clifton</Link></li>
              <li><Link href="/marketplace" className="hover:text-secondary">Emaar Oceanfront</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Inquiries</h4>
            <div className="space-y-4">
              <p className="text-3xl font-black tracking-tighter">+92 342 3200070</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
          <span>© 2024 STN ESTATE (KARACHI). ALL RIGHTS RESERVED.</span>
          <div className="flex gap-10">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>

      <a href="https://wa.me/923423200070" target="_blank" className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-3xl hover:scale-110 transition-transform pulse-hover">
        <MessageSquare className="w-8 h-8" />
      </a>
    </main>
  );
}

function PropertyCard({ property, isFavorite, onToggleFav }: { property: any, isFavorite: boolean, onToggleFav: () => void }) {
  return (
    <Card className="tilt-card glass-dark rounded-[1.5rem] overflow-hidden group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image 
          src={property.image} 
          alt={property.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
          sizes="(max-width: 768px) 100vw, 33vw"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {property.featured && <Badge className="bg-secondary text-secondary-foreground font-black text-[9px] uppercase tracking-widest px-3 py-0.5">Elite</Badge>}
        </div>
        <button 
          onClick={(e) => { e.preventDefault(); onToggleFav(); }} 
          className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md transition-all ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-secondary font-black text-2xl tracking-tighter">PKR {(property.price / 10000000).toFixed(2)} Cr</p>
        </div>
      </div>
      <CardContent className="p-6 space-y-5">
        <div className="space-y-1">
          <h3 className="text-xl font-black font-headline text-white group-hover:text-secondary transition-colors line-clamp-1">{property.title}</h3>
          <p className="text-white/50 flex items-center text-[10px] font-bold uppercase tracking-widest"><MapPin className="w-3 h-3 mr-2 text-secondary" /> {property.location}</p>
        </div>
        
        {/* Rating Section */}
        <div className="flex items-center gap-1 group/rating">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 transition-all duration-300 ${i < Math.floor(property.rating) ? 'fill-secondary text-secondary group-hover/rating:scale-110 group-hover/rating:drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]' : 'text-white/20'}`} 
              />
            ))}
          </div>
          <span className="text-sm font-black text-white ml-2">{property.rating}</span>
          <span className="text-[10px] text-white/40 font-bold ml-1">({property.reviews} reviews)</span>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-white/5 text-[9px] font-black uppercase tracking-[0.2em] text-white/40">
          <div className="flex items-center gap-2"><Home className="w-3.5 h-3.5 text-secondary" /> {property.beds} Bed</div>
          <div className="flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-secondary" /> {property.baths} Bath</div>
          <div className="flex items-center gap-2"> {property.area}</div>
        </div>
        <Link href={`/property/${property.id}`}>
          <Button variant="outline" className="w-full h-12 border-white/10 hover:bg-secondary hover:text-secondary-foreground text-white font-black rounded-xl text-[10px] uppercase tracking-widest">
            View Details <ChevronRight className="w-3 h-3 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function TrustItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="text-center space-y-4">
      <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Icon className="w-8 h-8 text-secondary" />
      </div>
      <h4 className="text-2xl font-black font-headline text-white">{title}</h4>
      <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-[250px] mx-auto">{desc}</p>
    </div>
  );
}
