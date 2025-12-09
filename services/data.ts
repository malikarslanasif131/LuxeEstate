import { Property, Building, Testimonial, BlogPost } from '../types';

const LOCATIONS = ['Downtown', 'Suburbs', 'Waterfront', 'Financial District', 'Arts District', 'West End'];
const AMENITIES = ['Pool', 'Gym', 'Parking', 'Pet Friendly', 'Balcony', 'Concierge', 'Rooftop', 'Spa'];
const IMAGES = [
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1600596542815-2250c3d55e76?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=1000'
];

const generateProperties = (count: number): Property[] => {
  return Array.from({ length: count }).map((_, i) => {
    const type = ['Studio', '1 Bedroom', '2 Bedroom', '3+ Bedroom', 'Penthouse', 'House'][Math.floor(Math.random() * 6)] as Property['type'];
    const location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
    const price = 1500 + Math.floor(Math.random() * 8500);
    const bedrooms = type === 'Studio' ? 1 : type === 'Penthouse' ? 4 : parseInt(type[0]) || 3;
    
    // Generate coordinate around New York center
    const lat = 40.7128 + (Math.random() - 0.5) * 0.1;
    const lng = -74.0060 + (Math.random() - 0.5) * 0.1;

    return {
      id: `prop-${i}`,
      title: `${type === 'Penthouse' ? 'Luxury' : 'Modern'} ${type} in ${location}`,
      price,
      type,
      location,
      bedrooms,
      bathrooms: Math.max(1, Math.floor(bedrooms * 0.75)),
      sqft: 500 + bedrooms * 400,
      image: IMAGES[i % IMAGES.length],
      images: IMAGES,
      features: AMENITIES.sort(() => 0.5 - Math.random()).slice(0, 4),
      description: `Experience the epitome of luxury living in this stunning ${type.toLowerCase()}. Located in the heart of ${location}, this unit features floor-to-ceiling windows, premium appliances, and access to world-class amenities.`,
      isFeatured: i < 6,
      isNew: i % 5 === 0,
      agent: {
        name: 'Sarah Jenkins',
        phone: '(555) 123-4567',
        email: 'sarah@luxeestate.com',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'
      },
      coordinates: { lat, lng }
    };
  });
};

export const properties = generateProperties(50);

export const buildings: Building[] = [
  {
    id: 'b1',
    name: 'The Pinnacle',
    location: 'Downtown',
    unitsAvailable: 12,
    minPrice: 2500,
    maxPrice: 8000,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000',
    amenities: ['Pool', 'Gym', 'Concierge'],
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 'b2',
    name: 'Harbor View',
    location: 'Waterfront',
    unitsAvailable: 8,
    minPrice: 1800,
    maxPrice: 4500,
    image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=1000',
    amenities: ['Rooftop', 'Parking', 'Pet Friendly'],
    coordinates: { lat: 40.7028, lng: -74.0160 }
  },
  {
    id: 'b3',
    name: 'Greenwood Heights',
    location: 'Suburbs',
    unitsAvailable: 24,
    minPrice: 1200,
    maxPrice: 3000,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    amenities: ['Park', 'Playground', 'Gym'],
    coordinates: { lat: 40.6528, lng: -73.9560 }
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'James Wilson',
    role: 'Tenant',
    text: 'Found my dream apartment in less than a week. The filtering tools made it so easy to find exactly what I wanted.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    rating: 5
  },
  {
    id: 't2',
    name: 'Elena Rodriguez',
    role: 'Homeowner',
    text: 'LuxeEstate helped me lease my property in record time. Professional service and great platform.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    rating: 5
  },
  {
    id: 't3',
    name: 'Michael Chen',
    role: 'Tenant',
    text: 'The virtual tours saved me so much time. I knew exactly what I was getting before I even visited.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    rating: 4
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'p1',
    title: 'Top 10 Interior Design Trends for 2024',
    category: 'Design',
    date: 'Mar 15, 2024',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Discover the latest styles that are transforming modern living spaces.'
  },
  {
    id: 'p2',
    title: 'A Guide to First-Time Renting',
    category: 'Guides',
    date: 'Mar 10, 2024',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Everything you need to know before signing your first lease agreement.'
  },
  {
    id: 'p3',
    title: 'Sustainable Living in the City',
    category: 'Lifestyle',
    date: 'Mar 05, 2024',
    image: 'https://images.unsplash.com/photo-1518005052387-dc04886bc3a7?auto=format&fit=crop&q=80&w=600',
    excerpt: 'How to maintain an eco-friendly lifestyle in an urban apartment environment.'
  }
];
