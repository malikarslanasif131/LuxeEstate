import React, { useState, useEffect } from 'react';
import { properties } from '../services/data';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyCardSkeleton } from '../components/Skeleton';
import { Filter, Search, ChevronDown, LayoutGrid, List } from 'lucide-react';

export const Properties: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Properties</h1>
            <p className="text-gray-500 mt-2">Showing {properties.length} available properties</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 rounded-lg shadow-sm border border-gray-100">
             <div className="flex items-center gap-2 px-3 border-r border-gray-100">
               <span className="text-sm text-gray-500 font-medium">Sort by:</span>
               <select className="text-sm font-bold text-gray-900 bg-transparent border-none focus:ring-0 cursor-pointer">
                 <option>Featured</option>
                 <option>Price (Low to High)</option>
                 <option>Price (High to Low)</option>
                 <option>Newest</option>
               </select>
             </div>
             <div className="flex gap-1">
               <button 
                 onClick={() => setView('grid')}
                 className={`p-2 rounded hover:bg-gray-100 transition-colors ${view === 'grid' ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
               >
                 <LayoutGrid className="h-5 w-5" />
               </button>
               <button 
                 onClick={() => setView('list')}
                 className={`p-2 rounded hover:bg-gray-100 transition-colors ${view === 'list' ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
               >
                 <List className="h-5 w-5" />
               </button>
             </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-1/4 flex-shrink-0">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Filters</h3>
                  <button className="text-sm text-blue-600 font-medium hover:underline">Reset</button>
                </div>

                <div className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-2 block">Keywords</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-4 block">Price Range</label>
                    <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>$500</span>
                      <span>$10,000+</span>
                    </div>
                  </div>

                  {/* Bedrooms */}
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-3 block">Bedrooms</label>
                    <div className="flex gap-2">
                      {['Any', '1', '2', '3', '4+'].map(opt => (
                        <button key={opt} className="flex-1 py-2 text-sm border border-gray-200 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors focus:bg-blue-50 focus:border-blue-600 focus:text-blue-700">
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-3 block">Amenities</label>
                    <div className="space-y-2">
                      {['Wifi', 'Air Conditioning', 'Pool', 'Parking', 'Gym', 'Pet Friendly'].map(amenity => (
                        <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          <span className="text-sm text-gray-600">{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                    Apply Filters
                  </button>
                </div>
             </div>
          </aside>

          {/* Results Grid */}
          <div className={`flex-1 grid gap-6 ${view === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
            {isLoading 
              ? Array.from({ length: 6 }).map((_, i) => <PropertyCardSkeleton key={i} />)
              : properties.map(prop => (
                  <PropertyCard 
                    key={prop.id} 
                    property={prop} 
                    className={view === 'list' ? 'flex flex-row md:h-64' : ''}
                  />
                ))
            }
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center">
          <button className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors mr-4">Previous</button>
          <div className="flex gap-2">
            {[1, 2, 3].map(page => (
              <button key={page} className={`w-12 h-12 rounded-lg font-bold flex items-center justify-center transition-colors ${page === 1 ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 hover:border-blue-600 text-gray-700'}`}>
                {page}
              </button>
            ))}
          </div>
          <button className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors ml-4">Next</button>
        </div>
      </div>
    </div>
  );
};
