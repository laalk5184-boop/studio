
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Menu, X, Heart, TrendingUp } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/marketplace' },
  { label: 'About', href: '/about' },
  { label: 'Latest Articles', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Update favorites count from localStorage
    const updateFavs = () => {
      const saved = localStorage.getItem('unique_favs');
      if (saved) setFavCount(JSON.parse(saved).length);
    };
    
    updateFavs();
    window.addEventListener('storage', updateFavs);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', updateFavs);
    };
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Logo />

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors hover:text-secondary ${isActive(item.href) ? 'text-secondary' : 'text-foreground'}`}
            >
              {item.label}
            </Link>
          ))}
          
          <div className="flex items-center gap-4 ml-4">
            <Link href="/favorites">
              <Button variant="ghost" size="icon" className="relative group">
                <Heart className={`w-5 h-5 ${favCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {favCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[8px] bg-red-500">
                    {favCount}
                  </Badge>
                )}
              </Button>
            </Link>
            <Link href="/list-property">
              <Button className="bg-primary text-primary-foreground font-black rounded-full px-6 hover:scale-105 transition-all shadow-xl shadow-primary/20 pulse-hover">
                Sell Property
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center gap-4">
          <Link href="/favorites">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className={`w-5 h-5 ${favCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </Link>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass w-[300px] border-l border-white/10">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Mobile Navigation</SheetDescription>
              <div className="flex flex-col gap-8 pt-12">
                {NAV_ITEMS.map((item) => (
                  <Link 
                    key={item.href} 
                    href={item.href} 
                    onClick={() => setIsOpen(false)}
                    className={`text-xl font-black font-headline tracking-tighter italic ${isActive(item.href) ? 'text-secondary' : 'text-foreground'}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-8 space-y-4">
                  <Link href="/list-property" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-primary text-background font-black rounded-xl h-14">
                      Sell Property
                    </Button>
                  </Link>
                  <Link href="/compare" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full rounded-xl h-14 font-black">
                      <TrendingUp className="w-4 h-4 mr-2" /> Compare Assets
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
