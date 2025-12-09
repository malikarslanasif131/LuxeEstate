import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Bed, Bath, Move, Check, Share2, Heart, Calendar, ArrowRight, User } from 'lucide-react';
import { properties } from '../services/data';
import { PropertyDetailSkeleton } from '../components/Skeleton';
import { Map } from '../components/Map';

export const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  
  // In a real app, fetch by ID. Here we mock finding it.
  const property = properties.find(p => p.id === id) || properties[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate data fetch delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading || !property) return <PropertyDetailSkeleton />;

  return (
    <div className="bg-white pb-20">
      {/* Gallery Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[50vh] md:h-[60vh]">
        <div className="md:col-span-2 relative h-full">
          <img src={property.image} className="w-full h-full object-cover" alt="Main" />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <img src={property.images[1]} className="w-full h-full object-cover" alt="Detail 1" />
           <img src={property.images[2]} className="w-full h-full object-cover" alt="Detail 2" />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <img src={property.images[3]} className="w-full h-full object-cover" alt="Detail 3" />
           <div className="relative h-full">
             <img src={property.images[4]} className="w-full h-full object-cover" alt="Detail 4" />
             <button className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-lg hover:bg-black/60 transition-colors">
               View All Photos
             </button>
           </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Header */}
            <div className="border-b border-gray-100 pb-8 mb-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase mb-3 inline-block">
                     {property.type}
                   </span>
                   <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
                   <div className="flex items-center text-gray-500">
                     <MapPin className="h-4 w-4 mr-1" />
                     {property.location}, New York, NY
                   </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
                    <Share2 className="h-5 w-5 text-gray-600" />
                  </button>
                  <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
                    <Heart className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="flex gap-8 text-gray-700 font-medium">
                <div className="flex items-center gap-2">
                  <div className="bg-gray-100 p-2 rounded-lg"><Bed className="h-5 w-5 text-gray-900" /></div>
                  {property.bedrooms} Bedrooms
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-gray-100 p-2 rounded-lg"><Bath className="h-5 w-5 text-gray-900" /></div>
                  {property.bathrooms} Bathrooms
                </div>
                <div className="flex items-center gap-2">
                   <div className="bg-gray-100 p-2 rounded-lg"><Move className="h-5 w-5 text-gray-900" /></div>
                  {property.sqft} sq ft
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this property</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {property.features.map(feat => (
                  <div key={feat} className="flex items-center gap-3 text-gray-700">
                    <Check className="h-5 w-5 text-green-500" />
                    {feat}
                  </div>
                ))}
                <div className="flex items-center gap-3 text-gray-700"><Check className="h-5 w-5 text-green-500" />Air Conditioning</div>
                <div className="flex items-center gap-3 text-gray-700"><Check className="h-5 w-5 text-green-500" />Dishwasher</div>
                <div className="flex items-center gap-3 text-gray-700"><Check className="h-5 w-5 text-green-500" />Hardwood Floors</div>
              </div>
            </div>

            {/* Map Integration */}
            <div className="mb-10">
               <h2 className="text-2xl font-bold text-gray-900 mb-6">Location</h2>
               <div className="bg-white border border-gray-100 w-full h-96 rounded-xl overflow-hidden shadow-sm">
                 {property.coordinates ? (
                    <Map 
                        lat={property.coordinates.lat} 
                        lng={property.coordinates.lng} 
                    />
                 ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
                        Location data unavailable
                    </div>
                 )}
               </div>
            </div>

          </div>

          {/* Sticky Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                 <div className="flex items-end gap-2 mb-6">
                   <span className="text-3xl font-bold text-blue-600">${property.price.toLocaleString()}</span>
                   <span className="text-gray-500 mb-1">/month</span>
                 </div>
                 
                 <div className="space-y-4 mb-6">
                   <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                     <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Check-in</label>
                     <div className="flex items-center gap-2 text-gray-900 font-medium">
                       <Calendar className="h-4 w-4 text-blue-500" />
                       Select Date
                     </div>
                   </div>
                   <button className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                     Request to Book
                   </button>
                   <button className="w-full bg-white border border-blue-600 text-blue-600 font-bold py-3.5 rounded-lg hover:bg-blue-50 transition-colors">
                     Schedule Tour
                   </button>
                 </div>
                 
                 <p className="text-center text-xs text-gray-400">You won't be charged yet</p>
              </div>

              {/* Agent Card */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <img src={property.agent.image} alt={property.agent.name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-100" />
                  <div>
                    <h3 className="font-bold text-gray-900">{property.agent.name}</h3>
                    <p className="text-sm text-gray-500">Property Manager</p>
                  </div>
                </div>
                <div className="space-y-3">
                   <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white font-bold py-2.5 rounded-lg hover:bg-gray-800 transition-colors">
                     Message Host
                   </button>
                   <div className="text-center text-sm text-gray-500">
                     {property.agent.phone}
                   </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
