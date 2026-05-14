
"use client";

import React, { useState } from 'react';
import { generatePropertyNarrative, type GeneratePropertyNarrativeInput, type GeneratePropertyNarrativeOutput } from '@/ai/flows/generate-property-narrative';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Sparkles, 
  Loader2, 
  Home, 
  MapPin, 
  DollarSign, 
  MoveRight, 
  Plus, 
  X, 
  Copy, 
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

export const AIPropertyTool = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratePropertyNarrativeOutput | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [newHighlight, setNewHighlight] = useState('');
  const [newFeature, setNewFeature] = useState('');

  const [form, setForm] = useState<GeneratePropertyNarrativeInput>({
    bedrooms: 3,
    bathrooms: 2,
    areaSqFt: 1500,
    locationHighlights: ['Saadi Town', 'Near Gated Community'],
    keyFeatures: ['Modern Kitchen', 'Reserved Parking'],
    propertyType: 'Apartment',
    price: 'PKR 15,000,000',
  });

  const addItem = (field: 'locationHighlights' | 'keyFeatures', value: string, setter: (v: string) => void) => {
    if (!value.trim()) return;
    setForm(prev => ({
      ...prev,
      [field]: [...prev[field], value.trim()]
    }));
    setter('');
  };

  const removeItem = (field: 'locationHighlights' | 'keyFeatures', index: number) => {
    setForm(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await generatePropertyNarrative(form);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not connect to the AI engine. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    const text = `${result.headline}\n\n${result.listingDescription}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Listing text copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="ai-tool" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="text-accent border-accent/50 px-4 py-1">AI-Powered Advantage</Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Smart Listing <span className="text-accent">Generator</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Empower your property listings with high-conversion narratives. Our AI understands Karachi's market dynamics to craft the perfect pitch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Card className="glass border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Property Specifications
              </CardTitle>
              <CardDescription>Detail your property to get a tailor-made professional listing.</CardDescription>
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
                      placeholder="e.g. House, Plot"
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
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Location Highlights</label>
                  <div className="flex gap-2">
                    <Input 
                      value={newHighlight} 
                      onChange={e => setNewHighlight(e.target.value)}
                      placeholder="e.g. Near Mosque, Park facing"
                      className="bg-background/50"
                      onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addItem('locationHighlights', newHighlight, setNewHighlight))}
                    />
                    <Button type="button" size="icon" variant="outline" onClick={() => addItem('locationHighlights', newHighlight, setNewHighlight)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.locationHighlights.map((h, i) => (
                      <Badge key={i} variant="secondary" className="pl-3 pr-1 py-1">
                        {h}
                        <button type="button" onClick={() => removeItem('locationHighlights', i)} className="ml-2 hover:text-destructive transition-colors">
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Key Features</label>
                  <div className="flex gap-2">
                    <Input 
                      value={newFeature} 
                      onChange={e => setNewFeature(e.target.value)}
                      placeholder="e.g. West Open, Security System"
                      className="bg-background/50"
                      onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addItem('keyFeatures', newFeature, setNewFeature))}
                    />
                    <Button type="button" size="icon" variant="outline" onClick={() => addItem('keyFeatures', newFeature, setNewFeature)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.keyFeatures.map((f, i) => (
                      <Badge key={i} variant="secondary" className="pl-3 pr-1 py-1">
                        {f}
                        <button type="button" onClick={() => removeItem('keyFeatures', i)} className="ml-2 hover:text-destructive transition-colors">
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Price Estimate</label>
                  <Input 
                    value={form.price} 
                    onChange={e => setForm({...form, price: e.target.value})}
                    placeholder="e.g. PKR 2.5 Crore"
                    className="bg-background/50" 
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 glow-btn bg-primary hover:bg-primary/90 text-lg font-bold" 
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Crafting Elite Narrative...
                    </>
                  ) : (
                    <>
                      Generate Elite Listing
                      <MoveRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {result ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-700">
                <Card className="glass border-accent/40 bg-accent/5 overflow-hidden">
                  <div className="bg-accent/10 px-6 py-3 flex justify-between items-center border-b border-accent/20">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> AI Generated Listing
                    </span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 hover:bg-accent/20" onClick={copyToClipboard}>
                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl text-accent font-headline leading-tight">{result.headline}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-foreground leading-relaxed text-lg italic whitespace-pre-wrap">
                      "{result.listingDescription}"
                    </p>
                    
                    <div className="pt-6 border-t border-white/5 grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-muted-foreground font-bold">Bedrooms</span>
                        <div className="flex items-center gap-2 font-bold"><Home className="w-4 h-4 text-accent" /> {form.bedrooms}</div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-muted-foreground font-bold">Bathrooms</span>
                        <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-accent" /> {form.bathrooms}</div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-muted-foreground font-bold">Price</span>
                        <div className="flex items-center gap-2 font-bold"><DollarSign className="w-4 h-4 text-accent" /> {form.price || 'Contact for price'}</div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700 font-bold h-12 rounded-xl group" asChild>
                        <a href={`https://wa.me/923423200070?text=I'm interested in this property: ${result.headline}`} target="_blank" rel="noopener noreferrer">
                          <MessageSquare className="mr-2 w-5 h-5" />
                          List via WhatsApp
                        </a>
                      </Button>
                      <Button variant="outline" className="flex-1 h-12 rounded-xl border-accent/20 hover:bg-accent/10" onClick={copyToClipboard}>
                        <Copy className="mr-2 w-4 h-4" />
                        Copy Text
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-border rounded-[2rem] bg-muted/20">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />
                  <Sparkles className="relative w-20 h-20 text-muted-foreground opacity-30 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold font-headline mb-4">Elite Narratives Wait</h3>
                <p className="text-muted-foreground max-w-sm">
                  Input your property specifications and let our AI transform them into a compelling, professional real estate listing.
                </p>
                <div className="mt-8 flex gap-2">
                  <Badge variant="outline" className="opacity-50">SEO Optimized</Badge>
                  <Badge variant="outline" className="opacity-50">High Conversion</Badge>
                  <Badge variant="outline" className="opacity-50">Market Ready</Badge>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
