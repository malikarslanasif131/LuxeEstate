import React, { useState, useEffect, useRef } from 'react';
import { X, Search, Clock, TrendingUp, ChevronRight, Home, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    
    // Close on escape
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    // Lock body scroll
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity opacity-100" 
        onClick={onClose} 
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header/Input */}
        <div className="flex items-center gap-4 p-5 border-b border-gray-100">
          <Search className="h-6 w-6 text-blue-600" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by location, property type, or amenities..."
            className="flex-1 text-xl font-medium placeholder-gray-400 border-none focus:ring-0 px-0 py-2"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            onClick={onClose} 
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 bg-gray-50 min-h-[400px]">
          {query.length > 0 ? (
            <div>
               <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 pl-2">Suggestions</h3>
               {/* Mock Suggestions */}
               <ul className="space-y-1">
                 {['Modern Apartment in Downtown', 'Luxury Penthouse', 'Waterfront Studio', 'Family Home Suburbs', '2 Bedroom with Pool']
                  .filter(i => i.toLowerCase().includes(query.toLowerCase()))
                  .map((item, i) => (
                   <li key={i}>
                     <Link 
                        to="/properties" 
                        onClick={onClose} 
                        className="flex items-center gap-4 p-3 hover:bg-white hover:shadow-sm rounded-xl transition-all text-gray-700 font-medium group"
                     >
                       <div className="bg-blue-100 p-2 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Search className="h-4 w-4" />
                       </div>
                       {item}
                       <ChevronRight className="h-4 w-4 text-gray-300 ml-auto group-hover:text-gray-500" />
                     </Link>
                   </li>
                 ))}
                 {['Downtown', 'Brooklyn', 'Queens'].filter(i => i.toLowerCase().includes(query.toLowerCase())).map((item, i) => (
                    <li key={`loc-${i}`}>
                        <Link 
                            to="/properties" 
                            onClick={onClose} 
                            className="flex items-center gap-4 p-3 hover:bg-white hover:shadow-sm rounded-xl transition-all text-gray-700 font-medium group"
                        >
                            <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <MapPin className="h-4 w-4" />
                            </div>
                            {item}
                            <ChevronRight className="h-4 w-4 text-gray-300 ml-auto group-hover:text-gray-500" />
                        </Link>
                    </li>
                 ))}
               </ul>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" /> Recent Searches
                </h3>
                <ul className="space-y-2">
                  {[
                      { icon: MapPin, text: 'Downtown, 2 Beds', sub: 'Location search' }, 
                      { icon: Home, text: 'Luxury Penthouse', sub: 'Property type' }
                  ].map((item, i) => (
                    <li key={i}>
                      <button 
                        onClick={() => setQuery(item.text.split(',')[0])}
                        className="flex items-center w-full p-3 hover:bg-white hover:shadow-sm rounded-xl transition-all text-left group"
                      >
                        <div className="bg-gray-200 p-2 rounded-lg text-gray-500 mr-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                            <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                            <span className="block text-gray-700 font-medium">{item.text}</span>
                            <span className="block text-xs text-gray-400">{item.sub}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5" /> Popular Right Now
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Penthouse', 'Pet Friendly', 'Swimming Pool', 'New York', 'Loft', 'Waterfront', 'Gym'].map(tag => (
                    <Link 
                        to="/properties" 
                        onClick={onClose} 
                        key={tag} 
                        className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:border-blue-500 hover:text-blue-600 hover:shadow-sm transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
