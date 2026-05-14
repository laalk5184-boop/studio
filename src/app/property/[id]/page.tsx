
"use client";

import React, { use, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from '@/components/Logo';
import { PROPERTIES, AGENTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MapPin, 
  Home, 
  X, 
  Share2, 
  Heart, 
  Phone, 
  MessageSquare, 
  Calendar as CalendarIcon,
  ArrowLeft,
  CheckCircle2,
  Download,
  Eye,
  Loader2
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const property = PROPERTIES.find(p => p.id === id);
  const agent = AGENTS[0];
  
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isBooking, setIsBooking] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-4xl font-black font-headline">Property Not Found</h1>
        <p className="text-muted-foreground">The property you are looking for might have been sold or removed.</p>
        <Link href="/marketplace"><Button>Back to Marketplace</Button></Link>
      </div>
    );
  }

  const handleAction = (msg: string) => {
    toast({
      title: "Request Sent",
      description: msg,
    });
  };

  const handleScheduleVisit = async () => {
    if (!date) return;
    setIsBooking(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsBooking(false);
    toast({
      title: "Visit Scheduled!",
      description: `Your appointment for ${format(date, 'PPP')} has been requested. ${agent.name} will call you shortly to confirm.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/"><Logo /></Link>
          <div className="flex gap-4">
            <Link href="/marketplace">
              <Button variant="ghost" className="font-bold"><ArrowLeft className="w-4 h-4 mr-2" /> Marketplace</Button>
            </Link>
            <Button variant="outline" className="rounded-full" onClick={() => handleAction("Sharing options coming soon")}><Share2 className="w-4 h-4" /></Button>
            <Button variant="outline" className="rounded-full text-red-500" onClick={() => handleAction("Property added to your favorites")}><Heart className="w-4 h-4" /></Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        <div className="grid md:grid-cols-4 gap-4 h-[60vh]">
          <div className="md:col-span-3 relative rounded-[2rem] overflow-hidden group">
            <Image src={property.image} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute bottom-8 left-8">
              <Badge className="bg-primary text-background font-black text-lg px-6 py-2">PKR {(property.price / 10000000).toFixed(2)} Crore</Badge>
            </div>
          </div>
          <div className="hidden md:flex flex-col gap-4">
            <div className="flex-1 relative rounded-2xl overflow-hidden border border-primary/10">
              <Image src={`https://picsum.photos/seed/${id}1/400/300`} alt="Gallery" fill className="object-cover" />
            </div>
            <div className="flex-1 relative rounded-2xl overflow-hidden border border-primary/10">
              <Image src={`https://picsum.photos/seed/${id}2/400/300`} alt="Gallery" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center cursor-pointer">
                <span className="text-white font-black text-xl">+12 Photos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="uppercase font-bold tracking-widest">{property.type}</Badge>
                <Badge variant="outline" className="text-primary border-primary/20 uppercase font-bold tracking-widest">Verified Listing</Badge>
              </div>
              <h1 className="text-5xl font-black font-headline tracking-tighter">{property.title}</h1>
              <p className="text-xl text-muted-foreground flex items-center"><MapPin className="w-6 h-6 mr-2 text-primary" /> {property.location}, {property.city}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 glass rounded-[2rem] border-primary/10">
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bedrooms</p>
                <p className="text-2xl font-black flex items-center justify-center gap-2"><Home className="w-5 h-5 text-primary" /> {property.beds}</p>
              </div>
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bathrooms</p>
                <p className="text-2xl font-black flex items-center justify-center gap-2"><X className="w-5 h-5 text-primary" /> {property.baths}</p>
              </div>
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Area</p>
                <p className="text-2xl font-black">{property.area}</p>
              </div>
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Facing</p>
                <p className="text-2xl font-black">{property.facing || 'East'}</p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-black font-headline">Description</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience luxury living in this magnificent property located in the heart of {property.location}. This {property.type} features modern Spanish design, premium finishes, and is situated in a high-security gated community. Perfect for families looking for comfort and elite social status.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['24/7 Security', 'Reserved Parking', 'Electricity Backup', 'Modern Kitchen', 'Spacious Garden', 'Central Cooling'].map(f => (
                  <div key={f} className="flex items-center gap-3 font-bold text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> {f}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-black font-headline">Location Maps</h3>
              <div className="aspect-video w-full rounded-[2rem] overflow-hidden bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground font-bold">Interactive GIS Maps Integration</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-8">
            <Card className="glass border-primary/20 p-8 rounded-[2rem] sticky top-32">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
                    <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-xl">{agent.name}</h4>
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{agent.company}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full h-14 bg-primary text-background font-black rounded-xl text-lg hover:scale-105 transition-transform" onClick={() => handleAction(`Call request sent to ${agent.name}`)}>
                    <Phone className="w-5 h-5 mr-2" /> Call Now
                  </Button>
                  <Button variant="outline" className="w-full h-14 border-primary/20 text-primary font-black rounded-xl text-lg hover:bg-primary/10" asChild>
                    <a href={`https://wa.me/923423200070?text=I'm interested in ${property.title}`} target="_blank">
                      <MessageSquare className="w-5 h-5 mr-2" /> WhatsApp Inquiry
                    </a>
                  </Button>
                </div>

                <div className="space-y-4 pt-6 border-t border-primary/10">
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Schedule a Visit</p>
                  <div className="flex gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="secondary" className="w-full rounded-xl h-12 font-bold">
                          <CalendarIcon className="w-4 h-4 mr-2" /> 
                          {date ? format(date, "PPP") : "Pick Date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-background border-primary/10" align="end">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <Button 
                    disabled={!date || isBooking} 
                    onClick={handleScheduleVisit}
                    className="w-full bg-primary/20 text-primary hover:bg-primary hover:text-background font-black h-12 rounded-xl transition-all"
                  >
                    {isBooking ? <Loader2 className="w-5 h-5 animate-spin" /> : "Confirm Schedule"}
                  </Button>
                </div>

                <div className="pt-6 space-y-4">
                  <Button variant="ghost" className="w-full text-muted-foreground font-bold" onClick={() => handleAction("PDF Brochure is being generated...")}>
                    <Download className="w-4 h-4 mr-2" /> Download Brochure
                  </Button>
                </div>
              </div>
            </Card>

            <div className="p-8 rounded-[2rem] bg-muted/30 border border-primary/5 space-y-4 text-center">
              <Eye className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-black">124 People Viewed</h4>
              <p className="text-sm text-muted-foreground">This property is in high demand. Book your visit early.</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
