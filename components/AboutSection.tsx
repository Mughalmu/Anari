'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SALON_INFO } from '@/data/salonData';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0d0d0f] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none transform -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Large Premium Salon Image Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black border border-white/10 group h-[480px] sm:h-[540px]">
              <Image
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                alt="Style Cave Salon Experience"
                fill
                referrerPolicy="no-referrer"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* Image Frame Gold Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-card rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Civic Center Flagship</p>
                  <p className="text-sm text-white font-medium">Bahria Town, Rawalpindi</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center text-[#d4af37]">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Decorative Gold Accent Border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#d4af37]/20 rounded-2xl -z-10 hidden sm:block"></div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Small Label */}
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
              <span className="w-8 h-px bg-[#d4af37]"></span>
              <span>ABOUT STYLE CAVE</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Where Style Meets <span className="text-gold-gradient">Self-Care</span>
            </h2>

            {/* Professional verbatim Copy */}
            <p className="text-[#a39e93] text-base sm:text-lg leading-relaxed font-light">
              Style Cave Salon – Skin, Hair & Aesthetics brings together beauty, grooming and aesthetic care in a modern salon environment in Bahria Town, Rawalpindi. Our goal is to give every client a comfortable experience and professional beauty care tailored to their needs.
            </p>

            {/* Key Service Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Personalized Skin & Facial Care",
                "Modern Haircut & Color Styling",
                "Relaxing Beauty Treatments",
                "Professional Aesthetic Services"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2.5 text-xs text-[#e6e4df] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#services"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#d4af37] hover:text-white group transition-colors"
              >
                <span>DISCOVER OUR SERVICES</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
