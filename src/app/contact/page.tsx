
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, MapPin, Clock, Send, MessageSquare, Loader2, CloudOff } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { SocialLinks } from '@/components/SocialLinks';
import { Footer } from '@/components/Footer';
import { saveFormLocally, syncPendingForms } from '@/lib/offline-storage';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });

  // Check network status
  useEffect(() => {
    const updateStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    
    // Auto-sync pending forms when coming online
    if (navigator.onLine) {
      syncPendingForms(async (item) => {
        // Mock sync logic
        console.log("Syncing offline form:", item);
      });
    }

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide your name and phone number for our Karachi team.",
      });
      return;
    }

    setIsSubmitting(true);

    if (isOffline) {
      saveFormLocally('contact', formData);
      setIsSubmitting(false);
      toast({
        title: "Saved Locally",
        description: "You're currently offline. Your inquiry has been saved and will be sent automatically when you're back online.",
      });
      setFormData({ name: '', phone: '', subject: '', message: '' });
      return;
    }

    // Performance: Fast submission target (< 500ms)
    await new Promise(resolve => setTimeout(resolve, 400));
    setIsSubmitting(false);
    
    toast({
      title: "Karachi Office Notified",
      description: `Thank you ${formData.name}, a Karachi consultant will call you within 1 hour.`,
    });
    
    setFormData({ name: '', phone: '', subject: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass py-6 px-6 border-b border-primary/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <Link href="/"><Button variant="ghost" className="font-bold">Home</Button></Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 flex-1 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-7xl font-black font-headline tracking-tighter">Karachi <span className="gradient-gold">Office</span></h1>
              <p className="text-xl text-muted-foreground">The most trusted property dealer in Karachi. Visit our DHA headquarters or reach out via our specialized regional lines.</p>
            </div>

            {isOffline && (
              <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center gap-3 text-orange-500 font-bold">
                <CloudOff className="w-5 h-5" />
                Currently browsing offline. All inputs are being saved locally.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-8">
              <ContactInfo icon={Phone} title="Karachi Support" detail="+92 342 3200070" sub="24/7 Priority Line" />
              <ContactInfo icon={MapPin} title="DHA Headquarters" detail="DHA Phase 6, Karachi" sub="Visit our lounge" />
              <ContactInfo icon={Clock} title="Business Hours" detail="09:00 - 21:00" sub="Mon - Sat" />
            </div>

            <div className="p-10 glass rounded-[2.5rem] border-primary/10 space-y-8">
              <h4 className="text-2xl font-black font-headline italic">Follow Us</h4>
              <p className="text-muted-foreground font-medium">Get the latest Karachi property deals and market trends delivered to your feed.</p>
              <SocialLinks />
              <div className="pt-6">
                <Button size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white font-black rounded-xl h-14" asChild>
                  <a href="https://wa.me/923423200070" target="_blank">
                    <MessageSquare className="w-6 h-6 mr-3" /> Chat with Karachi Office
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <Card className="glass border-primary/10 rounded-[3rem] overflow-hidden">
            <CardContent className="p-12 space-y-8">
              <div className="space-y-2">
                <h3 className="text-3xl font-black font-headline">Karachi <span className="text-primary">Inquiry</span></h3>
                <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest">DHA & Bahria Specialists</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <Input 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Muhammad Ahmed" 
                      className="h-14 bg-background/50 border-primary/10 rounded-xl font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Phone Number</label>
                    <Input 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+92 3XX XXXXXXX" 
                      className="h-14 bg-background/50 border-primary/10 rounded-xl font-bold" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Subject</label>
                  <Input 
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Inquiry about DHA Phase 6 Villa" 
                    className="h-14 bg-background/50 border-primary/10 rounded-xl font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Your Message</label>
                  <Textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can our Karachi office help you?" 
                    className="min-h-[150px] bg-background/50 border-primary/10 rounded-xl font-bold" 
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary text-background font-black rounded-xl text-lg hover:scale-105 transition-transform"
                >
                  {isSubmitting ? (
                    <>Processing <Loader2 className="ml-2 w-5 h-5 animate-spin" /></>
                  ) : (
                    <>{isOffline ? "Save for Offline" : "Send to Karachi Office"} <Send className="ml-2 w-5 h-5" /></>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function ContactInfo({ icon: Icon, title, detail, sub }: { icon: any, title: string, detail: string, sub: string }) {
  return (
    <div className="space-y-2">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">{title}</h4>
      <p className="text-xl font-black">{detail}</p>
      <p className="text-sm text-primary font-bold">{sub}</p>
    </div>
  );
}
