'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Calendar, MapPin, Clock } from 'lucide-react';
import { SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-navbar py-3 shadow-2xl shadow-black/50'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="group flex flex-col focus:outline-none">
            <span className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-wider text-white group-hover:text-[#d4af37] transition-colors duration-300">
              STYLE CAVE
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-[0.25em] text-[#d4af37] font-medium uppercase font-sans-clean -mt-1">
              {SALON_INFO.subtitle}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#e6e4df]/90 hover:text-[#d4af37] transition-colors duration-200 tracking-wide hover:translate-y-[-1px] transform"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#0d0d0f] bg-gradient-to-r from-[#e8d5a3] via-[#d4af37] to-[#b8860b] hover:brightness-110 rounded-full transition-all shadow-md shadow-[#d4af37]/20 hover:shadow-lg hover:shadow-[#d4af37]/30 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5 mr-2" />
              Book Appointment
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center md:hidden space-x-2">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-[#d4af37]/40 text-[#d4af37] bg-[#d4af37]/10"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded-lg text-white hover:text-[#d4af37] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-navbar border-t border-white/10 px-4 pt-4 pb-6 mt-3 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-3 pb-3 border-b border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#e6e4df] hover:text-[#d4af37] py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Salon Quick Info on Mobile Menu */}
          <div className="text-xs text-[#a39e93] space-y-2 pt-1">
            <div className="flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-2 text-[#d4af37]" />
              <span>{SALON_INFO.shortLocation}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-2 text-[#d4af37]" />
              <span>{SALON_INFO.hours}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-3.5 h-3.5 mr-2 text-[#d4af37]" />
              <span>{SALON_INFO.phone}</span>
            </div>
          </div>

          {/* Large Mobile CTAs */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center py-3 px-3 text-xs font-bold uppercase tracking-wider text-black bg-[#d4af37] rounded-lg text-center"
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              Book Now
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center py-3 px-3 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg text-center"
            >
              <MessageCircle className="w-4 h-4 mr-1.5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
