
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Home, MapPin, DollarSign, Camera, CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function ListPropertyPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    type: 'House',
    city: 'Karachi',
    location: '',
    area: '',
    beds: '',
    baths: '',
    price: '',
    desc: '',
    name: '',
    phone: ''
  });

  const next = () => setStep(s => Math.min(s + 1, 4));
  const back = () => setStep(s => Math.max(s - 1, 1));

  const submitListing = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setStep(5); // Success state
    toast({
      title: "Listing Submitted Successfully!",
      description: "Our review team will verify your property within 12 hours.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="p-6 glass border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/"><Logo /></Link>
          <div className="hidden md:flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full transition-colors ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-12 h-1 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-3 h-3 rounded-full transition-colors ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-12 h-1 ${step >= 3 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-3 h-3 rounded-full transition-colors ${step >= 3 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-12 h-1 ${step >= 4 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`w-3 h-3 rounded-full transition-colors ${step >= 4 ? 'bg-primary' : 'bg-muted'}`} />
          </div>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          {step < 5 ? (
            <Card className="glass border-primary/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Sparkles className="w-32 h-32" />
              </div>
              <CardContent className="p-10 space-y-10">
                <div className="space-y-2">
                  <Badge className="bg-primary/20 text-primary border-primary/20 px-4 py-1">Step {step} of 4</Badge>
                  <h2 className="text-4xl font-black font-headline tracking-tighter">
                    {step === 1 && "Property Location"}
                    {step === 2 && "Property Features"}
                    {step === 3 && "Visuals & Description"}
                    {step === 4 && "Contact Details"}
                  </h2>
                </div>

                {step === 1 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                    <div className="grid grid-cols-2 gap-4">
                      {['House', 'Villa', 'Apartment', 'Plot'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setForm({...form, type: t})}
                          className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4 font-bold uppercase tracking-widest text-sm ${form.type === t ? 'bg-primary/10 border-primary text-primary' : 'border-primary/10 hover:border-primary/40'}`}
                        >
                          <Home className="w-8 h-8" /> {t}
                        </button>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select City</label>
                      <select className="w-full bg-background border-2 border-primary/10 h-14 rounded-xl px-4 font-bold text-lg focus:outline-none focus:border-primary">
                        <option>Karachi</option>
                        <option>Lahore</option>
                        <option>Islamabad</option>
                      </select>
                    </div>
                    <Input 
                      placeholder="Specific Society / Phase (e.g. DHA Phase 8)" 
                      className="h-14 rounded-xl bg-background border-2 border-primary/10 font-bold"
                    />
                  </div>
                )}

                {step === 2 && (
                  <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bedrooms</label>
                      <Input type="number" placeholder="0" className="h-14 bg-background border-2 border-primary/10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bathrooms</label>
                      <Input type="number" placeholder="0" className="h-14 bg-background border-2 border-primary/10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Area (e.g. 500 Sq Yd)</label>
                      <Input placeholder="500 Sq Yd" className="h-14 bg-background border-2 border-primary/10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Asking Price (PKR)</label>
                      <Input placeholder="2.5 Crore" className="h-14 bg-background border-2 border-primary/10" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                    <div className="border-2 border-dashed border-primary/20 rounded-2xl p-12 text-center space-y-4 hover:border-primary transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <Camera className="text-primary w-8 h-8" />
                      </div>
                      <p className="font-bold text-xl">Upload Property Photos</p>
                      <p className="text-muted-foreground text-sm">Drag and drop up to 15 high-quality images.</p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Detailed Description</label>
                      <Textarea placeholder="Describe the unique features, view, and nearby amenities..." className="min-h-[150px] bg-background border-2 border-primary/10" />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Your Full Name</label>
                      <Input placeholder="Muhammad Ali" className="h-14 bg-background border-2 border-primary/10 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">WhatsApp Number</label>
                      <Input placeholder="+92 3XX XXXXXXX" className="h-14 bg-background border-2 border-primary/10 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                      <Input type="email" placeholder="ali@example.com" className="h-14 bg-background border-2 border-primary/10 font-bold" />
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-10 border-t border-primary/10">
                  <Button 
                    variant="ghost" 
                    onClick={back} 
                    disabled={step === 1}
                    className="h-14 px-8 font-black uppercase tracking-widest text-muted-foreground"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" /> Back
                  </Button>
                  
                  {step < 4 ? (
                    <Button 
                      onClick={next}
                      className="h-14 px-12 bg-primary text-background font-black rounded-xl text-lg hover:scale-105 transition-transform"
                    >
                      Next Step <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  ) : (
                    <Button 
                      onClick={submitListing}
                      disabled={loading}
                      className="h-14 px-12 bg-primary text-background font-black rounded-xl text-lg hover:scale-105 transition-transform"
                    >
                      {loading ? "Processing..." : "Submit Listing"} <CheckCircle2 className="ml-2 w-5 h-5" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="text-center space-y-8 animate-in zoom-in duration-500">
              <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-primary/40">
                <CheckCircle2 className="w-16 h-16 text-background" />
              </div>
              <h1 className="text-5xl font-black font-headline">Listing <span className="gradient-gold">Submitted!</span></h1>
              <p className="text-xl text-muted-foreground max-w-lg mx-auto">Your property is now under review. Our specialized team will reach out to you within 12 hours for verification.</p>
              <div className="flex gap-4 justify-center">
                <Link href="/"><Button className="h-12 px-8 bg-muted rounded-xl font-bold">Back to Home</Button></Link>
                <Link href="/marketplace"><Button className="h-12 px-8 bg-primary text-background rounded-xl font-bold">Browse Listings</Button></Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
