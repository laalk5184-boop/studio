
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Building2, 
  TrendingUp, 
  Key, 
  Search, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  ChevronUp, 
  LayoutGrid,
  ShieldCheck,
  Clock,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ParticleBackground } from '@/components/ParticleBackground';
import { TypingEffect } from '@/components/TypingEffect';
import { ServiceCard } from '@/components/ServiceCard';
import { AIPropertyTool } from '@/components/AIPropertyTool';
import { TrustCounters } from '@/components/TrustCounters';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { toast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));
    setFormStatus('sent');
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <main className="relative min-h-screen">
      <Toaster />
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center glow-btn">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black font-headline tracking-tighter">
              STN <span className="text-accent">ELITE</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#ai-tool" className="hover:text-accent transition-colors">AI Tool</a>
            <a href="#testimonials" className="hover:text-accent transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white rounded-full px-6">
              +92 342 3200070
            </Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg md:hidden flex flex-col items-center justify-center gap-8 text-xl font-headline">
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#ai-tool" onClick={() => setMobileMenuOpen(false)}>AI Tool</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <Button className="glow-btn bg-primary w-64" onClick={() => setMobileMenuOpen(false)}>Call Now</Button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage?.imageUrl || ''} 
            alt="Hero Background" 
            fill 
            className="object-cover opacity-30 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
        </div>
        
        <ParticleBackground />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in duration-1000">
          <Badge className="bg-primary/20 text-accent border-accent/20 px-6 py-2 rounded-full uppercase tracking-widest font-bold">
            Premier Real Estate Experts in Karachi
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline leading-tight tracking-tight">
            Elevate Your <span className="gradient-text">Lifestyle</span> <br />
            Through <TypingEffect words={['Professional', 'Trusted', 'Fair Deals']} />
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Discover premium property solutions in Saadi Town and beyond. We turn investment dreams into reality with transparency and expertise.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="glow-btn bg-primary h-14 px-10 rounded-full text-lg font-bold group">
              Get Free Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-lg font-bold border-muted hover:bg-muted">
              View Featured Deals
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Builders / Counters */}
      <section className="py-24 border-y border-white/5 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <TrustCounters />
          <div className="flex flex-wrap justify-center gap-12 mt-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logos Placeholder */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2 font-headline font-bold text-xl">
                <ShieldCheck className="w-6 h-6" /> PARTNER {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold font-headline">Premium <span className="text-accent">Services</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Tailored real estate solutions designed for the discerning investor and homeowner.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Property Sales" 
              description="Seamless transactions with a focus on maximizing value for both buyers and sellers in Saadi Town."
              icon={Building2}
            />
            <ServiceCard 
              title="Investment Strategy" 
              description="Data-driven insights into Karachi's property market to help you secure better opportunities for growth."
              icon={TrendingUp}
            />
            <ServiceCard 
              title="Fair Rentals" 
              description="Trusted management and fair dealing for residential and commercial rentals with zero stress."
              icon={Key}
            />
            <ServiceCard 
              title="Expert Valuation" 
              description="Professional appraisal services to ensure you understand the true market potential of your assets."
              icon={Search}
            />
            <ServiceCard 
              title="Property Management" 
              description="End-to-end management ensuring your properties are maintained and yields are optimized."
              icon={LayoutGrid}
            />
            <ServiceCard 
              title="Legal Consultation" 
              description="Expert guidance through the complexities of property documentation and legal transfers."
              icon={ShieldCheck}
            />
          </div>
        </div>
      </section>

      {/* AI Tool Section */}
      <AIPropertyTool />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold font-headline">Voices of <span className="text-accent">Success</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Real feedback from our valued clients who experienced the STN difference.
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-muted/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold font-headline">Let's <span className="text-accent">Talk</span></h2>
              <p className="text-xl text-muted-foreground">Ready to take the next step in your property journey? Our team is available 24/7 to assist you.</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Phone className="w-6 h-6 text-accent group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Direct Line</h4>
                  <p className="text-muted-foreground">+92 342 3200070</p>
                  <Button variant="link" className="p-0 text-accent font-bold">Call Now</Button>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="w-6 h-6 text-accent group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Inquiry</h4>
                  <p className="text-muted-foreground">info@stnelite.com</p>
                  <Button variant="link" className="p-0 text-accent font-bold">Email Us</Button>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <MapPin className="w-6 h-6 text-accent group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Office</h4>
                  <p className="text-muted-foreground">X58C+2Q Saadi Town, Karachi, Pakistan</p>
                  <Button variant="link" className="p-0 text-accent font-bold">Get Directions</Button>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden h-80 relative glass border-accent/20">
              <div className="absolute inset-0 bg-muted flex items-center justify-center text-center p-8">
                <div className="space-y-4">
                  <MapPin className="w-12 h-12 text-accent mx-auto animate-bounce" />
                  <p className="font-bold text-lg">Interactive Map Integration</p>
                  <p className="text-sm text-muted-foreground">Visit us at Saadi Town, Karachi</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5 relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <MessageSquare className="w-32 h-32" />
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider">Full Name</label>
                  <Input placeholder="John Doe" className="h-14 bg-background/50" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider">Phone Number</label>
                  <Input placeholder="+92 3XX XXXXXXX" className="h-14 bg-background/50" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider">Email Address</label>
                <Input type="email" placeholder="john@example.com" className="h-14 bg-background/50" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider">Your Message</label>
                <Textarea placeholder="How can we help you?" className="min-h-[150px] bg-background/50" required />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-14 glow-btn bg-primary text-lg font-bold"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Sending Message...' : formStatus === 'sent' ? 'Message Sent!' : 'Send Inquiry'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-card border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Building2 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black font-headline tracking-tighter">
              STN <span className="text-accent">ELITE</span>
            </span>
          </div>
          <p className="text-muted-foreground max-w-md mx-auto">
            Providing premium real estate services with integrity and excellence since 2017.
          </p>
          <div className="flex justify-center gap-6">
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary transition-colors"><Phone className="w-5 h-5" /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary transition-colors"><MessageSquare className="w-5 h-5" /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
          <div className="pt-8 border-t border-white/5 text-sm text-muted-foreground">
            © 2024 STN Elite Hub (Property Dealer). All rights reserved. Professional | Trusted | Fair Deals
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <Button 
          onClick={scrollToTop}
          className={`w-12 h-12 rounded-full glass border-accent/20 hover:bg-accent hover:text-white p-0 transition-all duration-500 ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        >
          <ChevronUp className="w-6 h-6" />
        </Button>
        <a 
          href="https://wa.me/923423200070" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform animate-bounce"
        >
          <MessageSquare className="w-7 h-7" />
        </a>
      </div>
    </main>
  );
}
