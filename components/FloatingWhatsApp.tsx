'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Phone Call Quick Action (Visible on Mobile/Tablet) */}
      <a
        href={`tel:${SALON_INFO.phone}`}
        className="pointer-events-auto sm:hidden w-11 h-11 rounded-full bg-black/80 border border-[#d4af37]/50 text-[#d4af37] flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        aria-label="Call Style Cave Salon"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-emerald-950/60 transition-all duration-300 hover:scale-105 active:scale-95 border border-emerald-400/30"
        aria-label="Chat with Style Cave Salon on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:mr-2.5 flex-shrink-0 animate-pulse" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">
          WhatsApp Us
        </span>

        {/* Online Status Badge Indicator */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-black"></span>
        </span>
      </a>

    </div>
  );
}
