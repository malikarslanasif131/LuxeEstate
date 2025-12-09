import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ArrowRight, Shield, Tag, Headset, CheckCircle, Home as HomeIcon } from 'lucide-react';
import { properties, buildings, testimonials, blogPosts } from '../services/data';
import { PropertyCard } from '../components/PropertyCard';

export const Home: React.FC = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
        {/* Background Slider - Simplified for Code Gen */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-4 mt-16">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Find Your Dream <span className="text-blue-500">Apartment</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Discover comfortable living in prime locations. We have curated the finest properties just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-600/30">
              Browse Properties
            </Link>
            <Link to="/buildings" className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all">
              View Buildings
            </Link>
          </div>
        </div>

        {/* Search Bar Overlay */}
        <div className="absolute -bottom-24 left-0 w-full z-20 px-4 hidden lg:block">
           <div className="container mx-auto max-w-5xl bg-white rounded-2xl shadow-2xl p-6 transform -translate-y-1/2">
             <form className="flex items-end gap-4" onSubmit={(e) => { e.preventDefault(); window.location.hash = '#/properties'; }}>
               <div className="flex-1">
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Location</label>
                 <div className="relative">
                   <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                   <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-0 text-gray-700 appearance-none font-medium">
                     <option>All Locations</option>
                     <option>Downtown</option>
                     <option>Suburbs</option>
                     <option>Waterfront</option>
                   </select>
                 </div>
               </div>
               <div className="flex-1">
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Type</label>
                 <div className="relative">
                   <HomeIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                   <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-0 text-gray-700 appearance-none font-medium">
                     <option>Any Type</option>
                     <option>Studio</option>
                     <option>1 Bedroom</option>
                     <option>2 Bedroom</option>
                   </select>
                 </div>
               </div>
               <div className="w-40">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input type="number" min="1" placeholder="1" className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-0 text-gray-700 font-medium" />
                  </div>
               </div>
               <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold h-[50px] flex items-center gap-2 transition-colors">
                 <Search className="h-5 w-5" />
                 Search
               </button>
             </form>
           </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-24 bg-gray-50 mt-12 lg:mt-0">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Hand-picked apartments in the most desirable locations, offering premium amenities and comfort.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {properties.slice(0, 6).map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/properties" className="inline-block border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full font-bold transition-all">
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Browse by Property Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: 'Studio', count: 45, icon: '🏢' },
              { label: '1 Bedroom', count: 78, icon: '🛏️' },
              { label: '2 Bedroom', count: 92, icon: '🏠' },
              { label: '3+ Bedroom', count: 34, icon: '🏡' },
              { label: 'Penthouse', count: 12, icon: '💎' },
              { label: 'Furnished', count: 56, icon: '🛋️' },
            ].map((cat, i) => (
              <Link to="/properties" key={i} className="group bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 border border-transparent hover:border-blue-100">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{cat.label}</h3>
                <p className="text-sm text-gray-500">({cat.count})</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="md:w-1/2">
               <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose LuxeEstate?</h2>
               <p className="text-gray-400 mb-8 leading-relaxed">
                 We go above and beyond to ensure your home finding experience is seamless, secure, and satisfying. Our verified listings and dedicated support team make us the top choice for renters and buyers.
               </p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {[
                   { icon: Shield, title: 'Verified Listings', text: 'Every property is inspected.' },
                   { icon: Tag, title: 'Best Prices', text: 'No hidden fees, guaranteed.' },
                   { icon: Headset, title: '24/7 Support', text: 'We are here when you need us.' },
                   { icon: Calendar, title: 'Easy Booking', text: 'Seamless online process.' },
                 ].map((Feat, i) => (
                   <div key={i} className="flex gap-4">
                     <div className="bg-blue-600/20 p-3 rounded-lg h-fit">
                        <Feat.icon className="h-6 w-6 text-blue-500" />
                     </div>
                     <div>
                       <h4 className="font-bold mb-1">{Feat.title}</h4>
                       <p className="text-sm text-gray-400">{Feat.text}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
             <div className="md:w-1/2 relative">
               <div className="grid grid-cols-2 gap-4">
                 <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=600" className="rounded-2xl transform translate-y-12 shadow-2xl" alt="Interior" />
                 <img src="https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-2xl" alt="Interior" />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Find Your New Home?</h2>
           <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Browse hundreds of apartments and schedule viewings today.</p>
           <Link to="/properties" className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl">
             Start Your Search
           </Link>
        </div>
      </section>
    </div>
  );
};
