'use client';

import React from 'react';
import { SALON_INFO, getWhatsAppLink } from '@/data/salonData';
import { Phone, MapPin, Clock, MessageCircle, Calendar } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
    { name: 'Book Appointment', href: '#booking' },
  ];

  return (
    <footer className="bg-[#08080a] text-[#a39e93] pt-16 pb-12 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Subtitle */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block group">
              <span className="font-serif-luxury text-3xl font-bold tracking-wider text-white group-hover:text-[#d4af37] transition-colors">
                STYLE CAVE
              </span>
              <p className="text-xs tracking-[0.25em] text-[#d4af37] font-medium uppercase font-sans-clean">
                {SALON_INFO.subtitle}
              </p>
            </a>

            <p className="text-sm font-light max-w-md text-[#a39e93] leading-relaxed">
              Premium skin, hair, and aesthetic care tailored for elegance and confidence in Bahria Town, Rawalpindi.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp
              </a>
              <a
                href="#booking"
                className="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-[#0d0d0f] bg-[#d4af37] hover:brightness-110 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                Book Now
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#d4af37] transition-colors duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Salon Information
            </h4>
            
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <span>{SALON_INFO.location}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                <span>{SALON_INFO.phone}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                <span>12 PM – 12 AM Daily</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#a39e93] space-y-2 sm:space-y-0">
          <p>© 2026 Style Cave Salon. All Rights Reserved.</p>
          <p className="text-[#a39e93]/80">
            Civic Center, Bahria Town, Rawalpindi
          </p>
        </div>

      </div>
    </footer>
  );
}
