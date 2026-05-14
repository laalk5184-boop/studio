
"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { AGENTS } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star, MessageSquare, Phone, ShieldCheck, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="glass py-6 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/"><Logo /></Link>
          <Link href="/list-property"><Button className="bg-primary text-background font-black rounded-full">Register as Agent</Button></Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-6xl font-black font-headline tracking-tighter italic">Verified <span className="gradient-gold">Consultants</span></h1>
          <p className="text-xl text-muted-foreground">Connect with the top 1% of real estate professionals in Pakistan. Every agent in our directory is background checked and verified for legal expertise.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AGENTS.map(agent => (
            <Card key={agent.id} className="glass border-primary/10 overflow-hidden tilt-card group">
              <div className="p-8 space-y-8 text-center">
                <div className="relative w-32 h-32 mx-auto">
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20">
                    <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 bg-green-500 p-1.5 rounded-full border-4 border-background">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black font-headline">{agent.name}</h3>
                  <p className="text-primary font-bold uppercase tracking-widest text-xs">{agent.company}</p>
                </div>

                <div className="flex justify-center items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(agent.rating) ? 'fill-primary' : 'text-muted'}`} />
                  ))}
                  <span className="ml-2 font-black">{agent.rating}</span>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="flex-1 h-12 bg-muted hover:bg-primary hover:text-background transition-colors rounded-xl font-bold">
                    <Phone className="w-4 h-4 mr-2" /> Call
                  </Button>
                  <Button className="flex-1 h-12 bg-primary text-background rounded-xl font-bold" asChild>
                    <a href={`https://wa.me/923423200070?text=I'd like to consult with ${agent.name}`}>
                      <MessageSquare className="w-4 h-4 mr-2" /> Chat
                    </a>
                  </Button>
                </div>
              </div>
              <div className="bg-primary/5 p-4 text-center border-t border-primary/5 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
                <MapPin className="w-4 h-4" /> Specialist: DHA & Bahria Town
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
