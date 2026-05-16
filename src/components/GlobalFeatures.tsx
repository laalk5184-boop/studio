
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  X, 
  Mail, 
  MessageSquare, 
  Send, 
  Loader2, 
  TrendingUp, 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export const GlobalFeatures = () => {
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    // Newsletter Popup: Exactly after 15s (Performance Optimized)
    const newsletterTimer = setTimeout(() => {
      const shown = sessionStorage.getItem('stn_newsletter_shown');
      if (!shown) {
        setShowNewsletter(true);
      }
    }, 15000);

    // Optimized Exit Intent Detection (Instant)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        const shown = sessionStorage.getItem('stn_exit_shown');
        if (!shown) {
          setShowExitIntent(true);
        }
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(newsletterTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const closeNewsletter = useCallback(() => {
    setShowNewsletter(false);
    sessionStorage.setItem('stn_newsletter_shown', 'true');
  }, []);

  const closeExitIntent = useCallback(() => {
    setShowExitIntent(false);
    sessionStorage.setItem('stn_exit_shown', 'true');
  }, []);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChatLoading(true);
    // Performance: Fast target (< 200ms for opening, < 500ms for submission)
    await new Promise(r => setTimeout(r, 400));
    setChatLoading(false);
    setShowChat(false);
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. A Karachi consultant will get back to you soon.",
    });
  };

  return (
    <>
      {/* 1. Chat Widget - Optimized Performance */}
      <div className="fixed bottom-28 right-8 z-[60] flex flex-col items-end gap-4">
        {showChat && (
          <Card className="w-[350px] glass border-primary/20 shadow-2xl animate-in slide-in-from-bottom-4 duration-200">
            <div className="p-4 bg-primary text-background flex justify-between items-center rounded-t-lg">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-background/20 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-primary rounded-full" />
                </div>
                <div>
                  <h4 className="font-black text-sm">STN Karachi Support</h4>
                  <p className="text-[10px] opacity-70">Online now</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowChat(false)} className="text-background hover:bg-white/10">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-muted-foreground italic font-medium">"Hi! How can I help you with property in DHA Karachi?"</p>
              <form onSubmit={handleChatSubmit} className="space-y-4">
                <Input placeholder="Your Name" className="h-10 rounded-xl" required />
                <Input placeholder="Your Question" className="h-10 rounded-xl" required />
                <Button type="submit" disabled={chatLoading} className="w-full bg-primary text-background font-black rounded-xl h-10">
                  {chatLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4 mr-2" /> Start Chat</>}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
        <Button 
          onClick={() => setShowChat(!showChat)}
          className="w-16 h-16 bg-primary text-background rounded-full shadow-2xl hover:scale-110 transition-transform pulse-hover flex items-center justify-center"
        >
          <MessageSquare className="w-8 h-8" />
        </Button>
      </div>

      {/* 2. Newsletter Popup - Optimized Timing */}
      {showNewsletter && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeNewsletter} />
          <Card className="relative w-full max-w-lg glass border-primary/20 overflow-hidden animate-in zoom-in duration-300">
            <div className="absolute top-0 right-0 p-4">
              <Button variant="ghost" size="icon" onClick={closeNewsletter}><X className="w-5 h-5" /></Button>
            </div>
            <CardContent className="p-12 text-center space-y-8">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black font-headline tracking-tighter">Get Weekly <span className="gradient-gold">Alerts</span></h2>
                <p className="text-muted-foreground font-medium">Be the first to know about new listings in DHA Karachi.</p>
              </div>
              <div className="space-y-4">
                <Input placeholder="ahmed@example.pk" className="h-14 rounded-xl text-center text-lg" />
                <Button onClick={closeNewsletter} className="w-full h-14 bg-primary text-background font-black rounded-xl text-lg">Subscribe Now</Button>
                <button onClick={closeNewsletter} className="text-xs text-muted-foreground font-black uppercase tracking-widest hover:text-primary transition-colors">No thanks, I'll browse manually</button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 4. Exit Intent Popup - Optimized Instant Detection */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-6 md:pb-20">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeExitIntent} />
          <Card className="relative w-full max-w-2xl glass border-primary/20 overflow-hidden animate-in slide-in-from-bottom-full duration-500">
            <CardContent className="p-0 flex flex-col md:flex-row">
              <div className="flex-1 p-10 bg-primary text-background space-y-6">
                <Badge className="bg-secondary text-background font-black">Limited Offer</Badge>
                <h2 className="text-4xl font-black font-headline leading-tight italic">Wait! Don't Leave Yet</h2>
                <p className="opacity-80 font-medium">Get a FREE Property Valuation Report for your DHA Karachi assets.</p>
                <div className="flex gap-4 pt-4">
                   <div className="text-center"><p className="text-2xl font-black">100%</p><p className="text-[8px] uppercase font-bold opacity-60">Accuracy</p></div>
                   <div className="w-[1px] h-10 bg-white/20" />
                   <div className="text-center"><p className="text-2xl font-black">24h</p><p className="text-[8px] uppercase font-bold opacity-60">Turnaround</p></div>
                </div>
              </div>
              <div className="flex-[1.2] p-10 space-y-6 bg-background">
                <div className="space-y-4">
                  <Input placeholder="Full Name" className="h-12 rounded-xl" />
                  <Input placeholder="WhatsApp Number" className="h-12 rounded-xl" />
                  <select className="w-full h-12 rounded-xl border border-input bg-background px-3 font-bold text-sm">
                    <option>Villa / House</option>
                    <option>Plot</option>
                    <option>Commercial</option>
                  </select>
                  <Button onClick={closeExitIntent} className="w-full h-12 bg-primary text-background font-black rounded-xl group">
                    Get Free Valuation <TrendingUp className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                  <button onClick={closeExitIntent} className="w-full text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Maybe later</button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};
