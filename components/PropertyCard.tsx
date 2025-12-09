import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bed, Bath, Move, MapPin } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {property.isFeatured && (
          <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shadow-sm">
            Featured
          </span>
        )}
        
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-500 hover:text-red-500 hover:scale-110 transition-all shadow-sm">
          <Heart className="h-4 w-4" />
        </button>

        <div className="absolute bottom-4 left-4 text-white font-bold text-lg drop-shadow-md">
           ${property.price.toLocaleString()}<span className="text-sm font-normal">/mo</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <MapPin className="h-3.5 w-3.5" />
          {property.location}
        </div>
        <Link to={`/properties/${property.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {property.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-gray-600 text-sm">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-blue-500" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-blue-500" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Move className="h-4 w-4 text-blue-500" />
            <span>{property.sqft} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
};
