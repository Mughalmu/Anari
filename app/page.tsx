import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import FeaturedServiceCTA from '@/components/FeaturedServiceCTA';
import GallerySection from '@/components/GallerySection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import GoogleReviewsSection from '@/components/GoogleReviewsSection';
import AppointmentSection from '@/components/AppointmentSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d0f] text-[#e6e4df] relative overflow-hidden">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <AboutSection />
      <ServicesSection />
      <FeaturedServiceCTA />
      <GallerySection />
      <WhyChooseUsSection />
      <GoogleReviewsSection />
      <AppointmentSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
