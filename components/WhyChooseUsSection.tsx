'use client';

import React from 'react';
import { WHY_CHOOSE_US } from '@/data/salonData';
import { Sparkles, ShieldCheck, Layers, HeartHandshake, Check } from 'lucide-react';

export default function WhyChooseUsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#d4af37]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#d4af37]" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-[#d4af37]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#d4af37]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#d4af37]" />;
    }
  };

  return (
    <section className="py-24 bg-[#121215] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            <span className="w-8 h-px bg-[#d4af37]"></span>
            <span>OUR STANDARDS</span>
            <span className="w-8 h-px bg-[#d4af37]"></span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-wide">
            WHY CHOOSE <span className="text-gold-gradient">STYLE CAVE?</span>
          </h2>
          <p className="text-[#a39e93] text-base font-light">
            Dedicated to providing tailored beauty, skin, and grooming care in Bahria Town, Rawalpindi.
          </p>
        </div>

        {/* 4 Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="glass-card glass-card-hover p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {getIcon(item.iconName)}
                </div>
                
                <h3 className="font-serif-luxury text-2xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#a39e93] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center text-xs text-[#d4af37] font-medium">
                <Check className="w-4 h-4 mr-1.5 text-emerald-400" />
                <span>Style Cave Promise</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
