import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Building2, Car, Dumbbell, Waves, Check } from 'lucide-react';
import { buildings } from '../services/data';
import { Map } from '../components/Map';
import { Skeleton } from '../components/Skeleton';

export const BuildingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  
  const building = buildings.find(b => b.id === id) || buildings[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
      return (
          <div className="container mx-auto px-4 py-24 space-y-8">
              <Skeleton className="h-96 w-full rounded-2xl" />
              <div className="flex gap-8">
                  <div className="w-2/3 space-y-4">
                      <Skeleton className="h-12 w-3/4" />
                      <Skeleton className="h-6 w-1/2" />
                      <Skeleton className="h-40 w-full" />
                  </div>
                  <div className="w-1/3">
                      <Skeleton className="h-64 w-full" />
                  </div>
              </div>
          </div>
      );
  }

  return (
    <div className="bg-white pb-20">
      {/* Hero */}
      <div className="relative h-[60vh]">
        <img src={building.image} className="w-full h-full object-cover" alt={building.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white">
            <div className="container mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{building.name}</h1>
                <div className="flex items-center gap-2 text-lg md:text-xl text-gray-200">
                    <MapPin className="h-6 w-6" />
                    {building.location}, New York
                </div>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-12">
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-50 p-6 rounded-2xl">
                <div>
                    <p className="text-gray-500 text-sm mb-1">Units Available</p>
                    <p className="text-2xl font-bold text-gray-900">{building.unitsAvailable}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm mb-1">Price Range</p>
                    <p className="text-2xl font-bold text-blue-600">${building.minPrice.toLocaleString()}+</p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm mb-1">Year Built</p>
                    <p className="text-2xl font-bold text-gray-900">2021</p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm mb-1">Total Floors</p>
                    <p className="text-2xl font-bold text-gray-900">42</p>
                </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Building</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Welcome to {building.name}, where luxury meets convenience. Located in the heart of {building.location}, this premier residence offers state-of-the-art amenities, breathtaking views, and meticulously designed living spaces.
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Building Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {building.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="font-medium text-gray-700">{amenity}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                    <Car className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-700">Valet Parking</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                    <Dumbbell className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-700">Fitness Center</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                    <Waves className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-700">Spa & Sauna</span>
                </div>
              </div>
            </div>

            {/* Map */}
            <div>
               <h2 className="text-2xl font-bold text-gray-900 mb-6">Location</h2>
               <div className="bg-white border border-gray-100 w-full h-96 rounded-xl overflow-hidden shadow-sm">
                 {building.coordinates ? (
                    <Map lat={building.coordinates.lat} lng={building.coordinates.lng} />
                 ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
                        Location data unavailable
                    </div>
                 )}
               </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Interested in living here?</h3>
                    <p className="text-gray-500">Contact our leasing office to schedule a tour or get more information.</p>
                </div>
                
                <form className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500" />
                    <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500" />
                    <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500" />
                    <textarea rows={3} placeholder="I'm interested in..." className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500"></textarea>
                    <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg">
                        Request Information
                    </button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                    <p className="text-sm text-gray-500 mb-2">Or call us directly</p>
                    <a href="tel:+15550000000" className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">(555) 000-0000</a>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
