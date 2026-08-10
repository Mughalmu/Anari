import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Style Cave Salon | Skin, Hair & Aesthetics | Bahria Town Rawalpindi',
  description: 'Style Cave Salon offers professional skin, hair, beauty, grooming and aesthetic services in Civic Center, Bahria Town, Rawalpindi.',
  keywords: [
    'Style Cave Salon',
    'Bahria Town Rawalpindi Salon',
    'Skin Hair Aesthetics Rawalpindi',
    'Beauty Salon Rawalpindi',
    'Facial Treatments Rawalpindi',
    'Barber Services Rawalpindi',
    'Laser Hair Removal Rawalpindi'
  ],
  openGraph: {
    title: 'Style Cave Salon | Skin, Hair & Aesthetics',
    description: 'Style Cave Salon offers professional skin, hair, beauty, grooming and aesthetic services in Civic Center, Bahria Town, Rawalpindi.',
    type: 'website',
    locale: 'en_PK',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body suppressHydrationWarning className="bg-[#0d0d0f] text-[#e6e4df] antialiased selection:bg-[#d4af37] selection:text-[#0d0d0f]">
        {children}
      </body>
    </html>
  );
}

