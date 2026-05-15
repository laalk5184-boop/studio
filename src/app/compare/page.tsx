
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PROPERTIES, Property } from '@/app/data/mock-data';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Trash2, MapPin, Check, X } from 'lucide-react';
import Image from 'next/image';
import { Footer } from '@/components/Footer';

export default function ComparePage() {
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('stn_compare_ids');
    if (saved) setCompareIds(JSON.parse(saved));
  }, []);

  const removeCompare = (id: string) => {
    const newIds = compareIds.filter(f => f !== id);
    setCompareIds(newIds);
    localStorage.setItem('stn_compare_ids', JSON.stringify(newIds));
  };

  const compareProperties = PROPERTIES.filter(p => compareIds.includes(p.id));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 z-50 py-4 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <Link href="/marketplace">
            <Button variant="ghost" className="font-bold"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Marketplace</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-6 py-20 flex-1 w-full">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-7xl font-black font-headline tracking-tighter italic">Compare <span className="gradient-gold">Assets</span></h1>
            <p className="text-xl text-muted-foreground">Side-by-side technical analysis of Karachi property investment options.</p>
          </div>

          {compareProperties.length > 0 ? (
            <div className="overflow-x-auto rounded-[2rem] border border-primary/10 glass">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary/5 hover:bg-primary/5 border-primary/10">
                    <TableHead className="w-[300px] font-black uppercase text-xs tracking-widest p-8">Features</TableHead>
                    {compareProperties.map(prop => (
                      <TableHead key={prop.id} className="min-w-[300px] p-8 text-center">
                        <div className="space-y-6">
                          <div className="relative aspect-video rounded-2xl overflow-hidden border border-primary/10">
                            <Image src={prop.image} alt={prop.title} fill className="object-cover" />
                          </div>
                          <h3 className="text-xl font-black font-headline">{prop.title}</h3>
                          <Button variant="destructive" size="sm" onClick={() => removeCompare(prop.id)} className="rounded-full">
                            <Trash2 className="w-4 h-4 mr-2" /> Remove
                          </Button>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-primary/5 hover:bg-transparent">
                    <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground p-8">Price</TableCell>
                    {compareProperties.map(prop => (
                      <TableCell key={prop.id} className="text-center p-8">
                        <p className="text-2xl font-black text-primary">PKR {(prop.price / 10000000).toFixed(2)} Cr</p>
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow className="border-primary/5 hover:bg-transparent">
                    <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground p-8">Location</TableCell>
                    {compareProperties.map(prop => (
                      <TableCell key={prop.id} className="text-center p-8 font-bold">
                        <MapPin className="w-4 h-4 inline mr-2 text-primary" /> {prop.location}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow className="border-primary/5 hover:bg-transparent">
                    <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground p-8">Area</TableCell>
                    {compareProperties.map(prop => (
                      <TableCell key={prop.id} className="text-center p-8 font-black">
                        {prop.area}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow className="border-primary/5 hover:bg-transparent">
                    <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground p-8">Bed / Bath</TableCell>
                    {compareProperties.map(prop => (
                      <TableCell key={prop.id} className="text-center p-8 font-black">
                        {prop.beds}B / {prop.baths}B
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow className="border-primary/5 hover:bg-transparent">
                    <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground p-8">Status</TableCell>
                    {compareProperties.map(prop => (
                      <TableCell key={prop.id} className="text-center p-8">
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/20 font-black">Karachi Verified</Badge>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-32 space-y-8 bg-muted/20 rounded-[3rem] border-2 border-dashed border-primary/10">
              <h3 className="text-3xl font-black font-headline">Nothing to compare yet</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">Select properties from the marketplace to perform a side-by-side technical comparison.</p>
              <Link href="/marketplace"><Button className="bg-primary text-background font-black px-10 h-14 rounded-xl">Go to Marketplace</Button></Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
