'use client';

import React from 'react';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { getWhatsAppLink } from '@/data/salonData';

export default function FeaturedServiceCTA() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-r from-[#0d0d0f] via-[#1a1813] to-[#0d0d0f] border-y border-[#d4af37]/30">
      {/* Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#d4af37]/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="space-y-6 max-w-2xl mx-auto">
          
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXECUTIVE BEAUTY EXPERIENCE</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            READY FOR YOUR <span className="text-gold-gradient">NEXT LOOK?</span>
          </h2>

          <p className="text-lg text-[#e5e0d8] font-light italic">
            &ldquo;Let&apos;s create a look that feels completely you.&rdquo;
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#0d0d0f] bg-gradient-to-r from-[#e8d5a3] via-[#d4af37] to-[#b8860b] hover:brightness-110 rounded-full transition-all shadow-xl shadow-[#d4af37]/25 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4 mr-2" />
              BOOK NOW
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-white glass-card border border-[#d4af37]/40 hover:bg-[#d4af37]/20 rounded-full transition-all"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" />
              CHAT ON WHATSAPP
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
