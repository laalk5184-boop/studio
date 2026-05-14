
"use client";

import React, { useState } from 'react';
import { generatePropertyNarrative, type GeneratePropertyNarrativeInput, type GeneratePropertyNarrativeOutput } from '@/ai/flows/generate-property-narrative';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, Home, MapPin, DollarSign, MoveRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const AIPropertyTool = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratePropertyNarrativeOutput | null>(null);
  const [form, setForm] = useState<GeneratePropertyNarrativeInput>({
    bedrooms: 3,
    bathrooms: 2,
    areaSqFt: 1500,
    locationHighlights: ['Saadi Town', 'Gated Community'],
    keyFeatures: ['Modern Kitchen', 'Parking'],
    propertyType: 'Apartment',
    price: 'PKR 15,000,000',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await generatePropertyNarrative(form);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-tool" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="text-accent border-accent/50 px-4 py-1">AI-Powered Advantage</Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Smart Listing Generator</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the future of real estate. Generate professional, high-conversion property narratives instantly using our proprietary AI engine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Card className="glass border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Property Details
              </CardTitle>
              <CardDescription>Enter basic info to generate a professional listing.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Type</label>
                    <Input 
                      value={form.propertyType} 
                      onChange={e => setForm({...form, propertyType: e.target.value})}
                      className="bg-background/50" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Area (Sq Ft)</label>
                    <Input 
                      type="number"
                      value={form.areaSqFt} 
                      onChange={e => setForm({...form, areaSqFt: Number(e.target.value)})}
                      className="bg-background/50" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Bedrooms</label>
                    <Input 
                      type="number"
                      value={form.bedrooms} 
                      onChange={e => setForm({...form, bedrooms: Number(e.target.value)})}
                      className="bg-background/50" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Bathrooms</label>
                    <Input 
                      type="number"
                      value={form.bathrooms} 
                      onChange={e => setForm({...form, bathrooms: Number(e.target.value)})}
                      className="bg-background/50" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Price Estimate</label>
                  <Input 
                    value={form.price} 
                    onChange={e => setForm({...form, price: e.target.value})}
                    placeholder="e.g. PKR 20,000,000"
                    className="bg-background/50" 
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full glow-btn bg-primary hover:bg-primary/90" 
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Crafting Narrative...
                    </>
                  ) : (
                    <>
                      Generate Listing
                      <MoveRight className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {result ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <Card className="glass border-accent/40 bg-accent/5">
                  <CardHeader>
                    <CardTitle className="text-xl text-accent font-headline">{result.headline}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground leading-relaxed italic">
                      "{result.listingDescription}"
                    </p>
                    <div className="pt-4 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="flex gap-1 items-center">
                        <Home className="w-3 h-3" /> {form.bedrooms} Bed
                      </Badge>
                      <Badge variant="secondary" className="flex gap-1 items-center">
                        <MapPin className="w-3 h-3" /> {form.locationHighlights[0]}
                      </Badge>
                      <Badge variant="secondary" className="flex gap-1 items-center">
                        <DollarSign className="w-3 h-3" /> {form.price}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-border rounded-2xl bg-muted/50">
                <Sparkles className="w-12 h-12 text-muted mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-muted-foreground">Ready to shine?</h3>
                <p className="text-muted-foreground">Input your property details and watch our AI create an irresistible listing for you.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
