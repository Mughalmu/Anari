'use client';

import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation, ExternalLink, Sparkles } from 'lucide-react';
import { SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#0d0d0f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FIND OUR SALON</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-wide">
            VISIT <span className="text-gold-gradient">STYLE CAVE</span>
          </h2>
          <p className="text-[#a39e93] text-base font-light">
            Conveniently situated in Civic Center, Bahria Town, Rawalpindi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-[#d4af37]/30 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold">Flagship Branch</span>
                <h3 className="font-serif-luxury text-2xl font-bold text-white mt-1">
                  Style Cave Salon – Skin, Hair & Aesthetics
                </h3>
              </div>

              {/* Location Detail */}
              <div className="flex items-start space-x-4 pt-2">
                <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#a39e93] font-medium">Address</h4>
                  <p className="text-sm text-white font-medium mt-0.5 leading-snug">
                    {SALON_INFO.location}
                  </p>
                </div>
              </div>

              {/* Phone Detail */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#a39e93] font-medium">Phone / WhatsApp</h4>
                  <p className="text-sm text-white font-semibold mt-0.5">
                    {SALON_INFO.phone}
                  </p>
                </div>
              </div>

              {/* Hours Detail */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#a39e93] font-medium">Opening Hours</h4>
                  <p className="text-sm text-white font-semibold mt-0.5">
                    Open Daily: 12:00 PM – 12:00 AM
                  </p>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${SALON_INFO.phone}`}
                  className="inline-flex items-center justify-center py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-[#d4af37] hover:brightness-110 transition-all text-center"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5" />
                  CALL NOW
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 transition-all text-center"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                  WHATSAPP
                </a>
              </div>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#e6e4df] glass-card hover:bg-white/10 border border-white/10 transition-all"
              >
                <Navigation className="w-3.5 h-3.5 mr-2 text-[#d4af37]" />
                GET DIRECTIONS
                <ExternalLink className="w-3 h-3 ml-2 opacity-60" />
              </a>
            </div>

          </div>

          {/* Embedded Google Maps Container */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl relative min-h-[400px]">
            <iframe
              title="Style Cave Salon Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.685233158498!2d73.10984857642646!3d33.50957904627196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed33075c7dd7%3A0x6b107e60b298453d!2sCivic%20Center%20Bahria%20Town%20Rawalpindi!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px', filter: 'grayscale(0.8) contrast(1.2) invert(0.9) hue-rotate(180deg)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
            
            {/* Map Pin Badge overlay */}
            <div className="absolute top-4 left-4 p-3 glass-card rounded-xl border border-white/10 max-w-xs pointer-events-none">
              <p className="text-xs font-bold text-white">Civic Center, Bahria Town</p>
              <p className="text-[10px] text-[#a39e93]">Rawalpindi, Pakistan</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
