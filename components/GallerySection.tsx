'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GALLERY_DATA, GalleryItem, getWhatsAppLink } from '@/data/salonData';
import { Maximize2, X, MessageCircle, Info, Image as ImageIcon } from 'lucide-react';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Interior', 'Hair', 'Skin', 'Aesthetics', 'Grooming'];

  const filteredGallery = activeFilter === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#0d0d0f] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>VISUAL PORTFOLIO</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-wide">
            THE STYLE CAVE <span className="text-gold-gradient">EXPERIENCE</span>
          </h2>
          <p className="text-[#a39e93] text-base font-light">
            Take a glimpse into our modern salon atmosphere, aesthetics, and transformations.
          </p>

          {/* Gallery Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-[#d4af37] text-black shadow-md shadow-[#d4af37]/20'
                    : 'glass-card text-[#a39e93] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Salon Owner Placeholder Notice Bar */}
        <div className="mb-8 p-3.5 rounded-xl glass-card border border-[#d4af37]/30 flex items-center justify-between text-xs text-[#e8d5a3]">
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
            <span>
              <strong>Salon Owner Demo Notice:</strong> High-resolution luxury sample photos are displayed below. Images are ready to be replaced with your actual salon photos in <code className="bg-black/50 px-1.5 py-0.5 rounded text-[#d4af37]">data/salonData.ts</code>.
            </span>
          </div>
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 rounded-2xl overflow-hidden glass-card cursor-pointer border border-white/10 transition-all duration-500 hover:border-[#d4af37]/50 hover:shadow-xl hover:shadow-[#d4af37]/10 transform hover:-translate-y-1"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                referrerPolicy="no-referrer"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
              />
              
              {/* Dark Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Top Tag */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest bg-black/60 backdrop-blur-md text-[#d4af37] rounded-full border border-white/10">
                  {item.category}
                </span>
                <span className="p-1.5 rounded-full bg-black/60 text-white/80 group-hover:text-[#d4af37] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <h3 className="font-serif-luxury text-xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center text-[11px] text-[#a39e93]">
                  <span>Click to expand view</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full glass-card rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
                  {selectedImage.category}
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  {selectedImage.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative h-[60vh] max-h-[500px] w-full rounded-xl overflow-hidden bg-black/80">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                referrerPolicy="no-referrer"
                className="object-contain object-center"
              />
            </div>

            {/* Modal Footer CTAs */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <p className="text-[#a39e93]">
                Experience this service at Style Cave Salon, Civic Center, Bahria Town.
              </p>
              <a
                href={getWhatsAppLink(`Hello Style Cave, I saw your ${selectedImage.title} photo in your gallery and would like to book a session.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-[#d4af37] hover:brightness-110 transition-all"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Inquire via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
