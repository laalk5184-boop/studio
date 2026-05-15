
"use client";

import React from 'react';
import { SocialLinks } from './SocialLinks';

export const StickySocials = () => {
  return (
    <div className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-4">
      <div className="w-[1px] h-20 bg-gradient-to-t from-primary/40 to-transparent mx-auto mb-4" />
      <SocialLinks className="flex-col" iconSize={22} />
      <div className="w-[1px] h-20 bg-gradient-to-b from-primary/40 to-transparent mx-auto mt-4" />
    </div>
  );
};
