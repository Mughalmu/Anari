'use client';

import React from 'react';
import { Star, MessageSquare, ExternalLink, Quote } from 'lucide-react';
import { SALON_INFO } from '@/data/salonData';

export default function GoogleReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-[#0d0d0f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Overall Rating Summary */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            <Star className="w-3.5 h-3.5 fill-[#d4af37]" />
            <span>CLIENT TESTIMONIALS</span>
          </div>
          
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-wide">
            GOOGLE <span className="text-gold-gradient">REVIEWS</span>
          </h2>

          {/* Rating Metric Card */}
          <div className="inline-flex items-center space-x-6 glass-card px-8 py-4 rounded-2xl border border-[#d4af37]/30 my-4">
            <div className="text-left">
              <div className="flex items-center space-x-2 text-[#d4af37]">
                <span className="font-serif-luxury text-3xl font-bold text-white">
                  {SALON_INFO.rating}
                </span>
                <div className="flex text-[#d4af37]">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#d4af37]" />
                  ))}
                  <Star className="w-4 h-4 fill-[#d4af37]/40 text-[#d4af37]" />
                </div>
              </div>
              <p className="text-xs text-[#a39e93] font-medium mt-0.5">Google Rating</p>
            </div>

            <div className="h-10 w-px bg-white/10"></div>

            <div className="text-left">
              <span className="font-serif-luxury text-3xl font-bold text-white">
                {SALON_INFO.reviewsCount}
              </span>
              <p className="text-xs text-[#a39e93] font-medium mt-0.5">Verified Reviews</p>
            </div>
          </div>
        </div>

        {/* 3 Review Placeholders (Strictly adherence: No fabricated reviews) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6 relative group hover:border-[#d4af37]/40 transition-colors"
            >
              <Quote className="w-8 h-8 text-[#d4af37]/30 group-hover:text-[#d4af37]/60 transition-colors" />
              
              <div className="space-y-3">
                <div className="flex text-[#d4af37] space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#d4af37]" />
                  ))}
                </div>
                <p className="text-sm italic text-[#a39e93] font-light leading-relaxed">
                  “Google Review will appear here.”
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#a39e93]">
                <span className="font-medium">Verified Google Customer</span>
                <span className="text-[10px] uppercase tracking-wider text-[#d4af37]/80">Google Review</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button to View Google Reviews */}
        <div className="text-center">
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#0d0d0f] bg-gradient-to-r from-[#e8d5a3] via-[#d4af37] to-[#b8860b] hover:brightness-110 rounded-full transition-all shadow-lg shadow-[#d4af37]/20 transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            VIEW GOOGLE REVIEWS
            <ExternalLink className="w-3.5 h-3.5 ml-2" />
          </a>
        </div>

      </div>
    </section>
  );
}
