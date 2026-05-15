
"use client";

import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Twitter, 
  MessageCircle,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SOCIAL_PLATFORMS = [
  { 
    name: 'Facebook', 
    icon: Facebook, 
    url: 'https://facebook.com/stnestate', 
    color: 'hover:text-[#1877F2]',
    hoverBg: 'hover:bg-[#1877F2]/15'
  },
  { 
    name: 'Instagram', 
    icon: Instagram, 
    url: 'https://instagram.com/stnestate', 
    color: 'hover:text-[#E4405F]',
    hoverBg: 'hover:bg-[#E4405F]/15'
  },
  { 
    name: 'X (Twitter)', 
    icon: Twitter, 
    url: 'https://twitter.com/stnestate', 
    color: 'hover:text-foreground',
    hoverBg: 'hover:bg-foreground/15'
  },
  { 
    name: 'LinkedIn', 
    icon: Linkedin, 
    url: 'https://linkedin.com/company/stnestate', 
    color: 'hover:text-[#0A66C2]',
    hoverBg: 'hover:bg-[#0A66C2]/15'
  },
  { 
    name: 'YouTube', 
    icon: Youtube, 
    url: 'https://youtube.com/@stnestate', 
    color: 'hover:text-[#FF0000]',
    hoverBg: 'hover:bg-[#FF0000]/15'
  },
  { 
    name: 'WhatsApp', 
    icon: MessageCircle, 
    url: 'https://wa.me/923423200070', 
    color: 'hover:text-[#25D366]',
    hoverBg: 'hover:bg-[#25D366]/15'
  },
];

export const SocialLinks = ({ className = "", iconSize = 24 }: { className?: string, iconSize?: number }) => {
  return (
    <TooltipProvider delayDuration={100}>
      <div className={`flex flex-wrap items-center gap-5 ${className}`}>
        {SOCIAL_PLATFORMS.map((platform) => (
          <Tooltip key={platform.name}>
            <TooltipTrigger asChild>
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-14 h-14 flex items-center justify-center rounded-2xl glass border-primary/10 transition-all duration-300 group hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] ${platform.color} ${platform.hoverBg}`}
                aria-label={platform.name}
              >
                <platform.icon 
                  size={iconSize} 
                  className="transition-transform group-hover:rotate-[5deg]" 
                />
              </a>
            </TooltipTrigger>
            <TooltipContent className="bg-primary text-primary-foreground border-secondary/20 font-bold uppercase tracking-widest text-[10px]">
              Follow on {platform.name}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};
