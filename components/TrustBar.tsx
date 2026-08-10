'use client';

import React from 'react';
import { Star, MessageSquareQuote, Clock, MapPin } from 'lucide-react';
import { SALON_INFO } from '@/data/salonData';

export default function TrustBar() {
  return (
    <section id="trust-bar" className="relative z-20 bg-[#161619] border-y border-[#d4af37]/20 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* Stat 1: Google Rating */}
          <div className="flex flex-col items-center justify-center p-2">
            <div className="flex items-center space-x-1.5 text-[#d4af37] mb-1">
              <Star className="w-5 h-5 fill-[#d4af37]" />
              <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                {SALON_INFO.rating} / 5
              </span>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#a39e93] font-medium">
              Google Rating
            </span>
          </div>

          {/* Stat 2: Google Reviews Count */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center space-x-2 text-[#d4af37] mb-1">
              <MessageSquareQuote className="w-5 h-5 text-[#d4af37]" />
              <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                {SALON_INFO.reviewsCount}
              </span>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#a39e93] font-medium">
              Verified Reviews
            </span>
          </div>

          {/* Stat 3: Hours */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center space-x-2 text-[#d4af37] mb-1">
              <Clock className="w-5 h-5 text-[#d4af37]" />
              <span className="font-sans-clean text-base sm:text-lg font-semibold text-white">
                12 PM – 12 AM
              </span>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#a39e93] font-medium">
              Open Daily
            </span>
          </div>

          {/* Stat 4: Location */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center space-x-2 text-[#d4af37] mb-1">
              <MapPin className="w-5 h-5 text-[#d4af37]" />
              <span className="font-sans-clean text-base sm:text-lg font-semibold text-white truncate max-w-[180px] sm:max-w-none">
                Bahria Town
              </span>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#a39e93] font-medium">
              Civic Center, Rawalpindi
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
