export const SALON_INFO = {
  name: "STYLE CAVE SALON",
  subtitle: "SKIN • HAIR • AESTHETICS",
  location: "Civic Center, Bahria Town, Rawalpindi, Pakistan",
  shortLocation: "Bahria Town, Rawalpindi",
  phone: "+92 306 5665666",
  phoneRaw: "923065665666",
  hours: "Daily, 12:00 PM – 12:00 AM",
  rating: "3.9",
  reviewsCount: "54",
  googleMapsUrl: "https://maps.google.com/?q=Civic+Center+Bahria+Town+Rawalpindi",
  defaultWhatsAppMessage: "Hello Style Cave Salon, I would like to book an appointment. Please share your available timings.",
};

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'Hair' | 'Skin' | 'Grooming' | 'Aesthetics';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "hair-styling",
    name: "Hair Styling",
    description: "Haircuts, styling and professional hair care.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    category: "Hair"
  },
  {
    id: "hair-color",
    name: "Hair Color",
    description: "Modern hair coloring and personalized looks.",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    category: "Hair"
  },
  {
    id: "hair-treatments",
    name: "Hair Treatments",
    description: "Professional treatments designed around your hair-care needs.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    category: "Hair"
  },
  {
    id: "skin-care",
    name: "Skin Care",
    description: "Beauty and skin-care services for a refreshed appearance.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    category: "Skin"
  },
  {
    id: "facial-treatments",
    name: "Facial Treatments",
    description: "Relaxing facial and beauty treatments.",
    image: "https://images.unsplash.com/photo-1512290900673-70024f0f0653?auto=format&fit=crop&w=800&q=80",
    category: "Skin"
  },
  {
    id: "barber-services",
    name: "Barber Services",
    description: "Professional grooming and styling.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    category: "Grooming"
  },
  {
    id: "laser-hair-removal",
    name: "Laser Hair Removal",
    description: "Laser hair-removal services.",
    image: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=800&q=80",
    category: "Aesthetics"
  },
  {
    id: "aesthetic-services",
    name: "Aesthetic Services",
    description: "Professional aesthetic beauty services.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    category: "Aesthetics"
  }
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  isPlaceholder: boolean;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Salon Interior",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-2",
    title: "Hair Styling",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-3",
    title: "Haircut & Grooming",
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-4",
    title: "Hair Color",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-5",
    title: "Skin Care",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-6",
    title: "Beauty Treatment",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1512290900673-70024f0f0653?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-7",
    title: "Aesthetic Treatment",
    category: "Aesthetics",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  },
  {
    id: "gal-8",
    title: "Grooming Session",
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80",
    isPlaceholder: true
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "pro-exp",
    title: "Professional Experience",
    description: "Focused beauty and grooming services.",
    iconName: "Sparkles"
  },
  {
    id: "mod-env",
    title: "Modern Environment",
    description: "A comfortable and contemporary salon atmosphere.",
    iconName: "ShieldCheck"
  },
  {
    id: "one-roof",
    title: "Beauty Under One Roof",
    description: "Hair, skin, beauty and aesthetic services in one place.",
    iconName: "Layers"
  },
  {
    id: "cust-focused",
    title: "Customer-Focused Service",
    description: "A convenient experience designed around the client.",
    iconName: "HeartHandshake"
  }
];

export const getWhatsAppLink = (customMessage?: string) => {
  const msg = encodeURIComponent(customMessage || SALON_INFO.defaultWhatsAppMessage);
  return `https://wa.me/${SALON_INFO.phoneRaw}?text=${msg}`;
};
