'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, MessageCircle, ChevronDown, Sparkles } from 'lucide-react';
import { SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Luxury Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
          alt="Style Cave Salon Interior Atmosphere"
          fill
          priority
          referrerPolicy="no-referrer"
          className="object-cover object-center scale-105 transform filter brightness-75 transition-transform duration-1000"
        />
        {/* Layered Vignette and Gradient Overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0f] via-[#0d0d0f]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-[#0d0d0f]/60"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Decorative Gold Accent Elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#e8d5a3]/5 rounded-full blur-2xl pointer-events-none"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left py-16">
        <div className="max-w-3xl space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-card border-gold-subtle text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Civic Center, Bahria Town, Rawalpindi</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            YOUR STYLE.<br />
            <span className="text-gold-gradient">YOUR BEAUTY.</span><br />
            YOUR CONFIDENCE.
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-[#e5e0d8]/90 font-light max-w-2xl leading-relaxed">
            Premium Skin, Hair & Aesthetic Experiences in Bahria Town, Rawalpindi.
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#0d0d0f] bg-gradient-to-r from-[#e8d5a3] via-[#d4af37] to-[#b8860b] hover:brightness-110 rounded-full transition-all shadow-xl shadow-[#d4af37]/20 hover:shadow-[#d4af37]/30 transform hover:-translate-y-0.5 text-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              BOOK YOUR APPOINTMENT
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-white glass-card border border-[#d4af37]/40 hover:bg-[#d4af37]/15 rounded-full transition-all text-center"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" />
              WHATSAPP US
            </a>
          </div>

          {/* Small Trust Line */}
          <div className="pt-6 flex items-center justify-center sm:justify-start space-x-3 text-xs tracking-widest uppercase text-[#a39e93] font-medium">
            <span>Hair</span>
            <span className="text-[#d4af37]">•</span>
            <span>Skin</span>
            <span className="text-[#d4af37]">•</span>
            <span>Beauty</span>
            <span className="text-[#d4af37]">•</span>
            <span>Aesthetics</span>
          </div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <a
        href="#trust-bar"
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-xs text-[#a39e93] hover:text-[#d4af37] transition-colors duration-300"
        aria-label="Scroll down"
      >
        <span className="tracking-widest uppercase mb-1 text-[10px]">Explore</span>
        <ChevronDown className="w-5 h-5 animate-bounce text-[#d4af37]" />
      </a>
    </section>
  );
}
