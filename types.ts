export interface Property {
  id: string;
  title: string;
  price: number;
  type: 'Studio' | '1 Bedroom' | '2 Bedroom' | '3+ Bedroom' | 'Penthouse' | 'House';
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  images: string[];
  features: string[];
  description: string;
  isFeatured?: boolean;
  isNew?: boolean;
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Building {
  id: string;
  name: string;
  location: string;
  unitsAvailable: number;
  minPrice: number;
  maxPrice: number;
  image: string;
  amenities: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar: string;
  rating: number;
}
