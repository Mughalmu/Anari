'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MessageCircle, Sparkles, ChevronRight } from 'lucide-react';
import { SERVICES_DATA, SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hair' | 'Skin' | 'Grooming' | 'Aesthetics'>('All');

  const filteredServices = activeCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#121215] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR PORTFOLIO OF CARE</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-wide">
            BEAUTY, <span className="text-gold-gradient">REDEFINED.</span>
          </h2>
          <p className="text-[#a39e93] text-base font-light">
            Explore our range of professional beauty, hair, skin and aesthetic services.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {(['All', 'Hair', 'Skin', 'Grooming', 'Aesthetics'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20 scale-105'
                    : 'glass-card text-[#a39e93] hover:text-white hover:border-[#d4af37]/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const waMessage = `Hello Style Cave Salon, I would like to enquire about ${service.name} services. Please share available details.`;
            const waUrl = getWhatsAppLink(waMessage);

            return (
              <div
                key={service.id}
                className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between border border-white/10"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-black/60">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161619] via-transparent to-transparent"></div>
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-black/60 backdrop-blur-md text-[#d4af37] rounded-full border border-white/10">
                    {service.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#a39e93] font-light leading-relaxed mt-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Enquire Now Button */}
                  <div className="pt-2 border-t border-white/5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#d4af37] border border-[#d4af37]/30 hover:bg-[#d4af37] hover:text-black transition-all duration-300 group/btn"
                    >
                      <MessageCircle className="w-3.5 h-3.5 mr-2 text-emerald-400 group-hover/btn:text-black transition-colors" />
                      <span>ENQUIRE NOW</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1 opacity-60 group-hover/btn:opacity-100 transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
