import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ChevronDown, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube, Building2, Home } from 'lucide-react';
import { properties } from '../services/data';
import { SearchModal } from './SearchModal';

const Navbar: React.FC<{ onSearchClick: () => void }> = ({ onSearchClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || !isHome ? 'bg-white text-gray-900 shadow-md' : 'bg-transparent text-white'
  }`;

  const featuredProp = properties[0];

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <Building2 className="h-8 w-8 text-blue-600" />
            <span>Luxe<span className="text-blue-600">Estate</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 font-medium">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            
            {/* Mega Menu Trigger */}
            <div className="group relative">
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors py-8">
                Properties <ChevronDown className="h-4 w-4" />
              </button>
              
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white text-gray-800 shadow-xl rounded-b-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top border-t border-gray-100 p-8 grid grid-cols-3 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-4 text-blue-600">Browse By Type</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li><Link to="/properties?type=Studio" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Studio Apartments</Link></li>
                    <li><Link to="/properties?type=1+Bedroom" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">1 Bedroom</Link></li>
                    <li><Link to="/properties?type=2+Bedroom" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">2 Bedroom</Link></li>
                    <li><Link to="/properties?type=3+Bedroom" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">3+ Bedroom</Link></li>
                    <li><Link to="/properties?type=Penthouse" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Luxury Penthouses</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-blue-600">Browse By Location</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li><Link to="/properties?location=Downtown" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Downtown</Link></li>
                    <li><Link to="/properties?location=Suburbs" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Suburbs</Link></li>
                    <li><Link to="/properties?location=Waterfront" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Waterfront</Link></li>
                    <li><Link to="/properties" className="font-semibold text-blue-600 mt-2 inline-block">View All Locations →</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-blue-600">Featured</h3>
                  <Link to={`/properties/${featuredProp.id}`} className="group/card block relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <img src={featuredProp.image} alt={featuredProp.title} className="w-full h-32 object-cover" />
                    <div className="p-3 bg-white">
                      <p className="font-bold text-gray-900 truncate">{featuredProp.title}</p>
                      <p className="text-blue-600 font-semibold">${featuredProp.price.toLocaleString()}/mo</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <Link to="/buildings" className="hover:text-blue-600 transition-colors">Buildings</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={onSearchClick}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link to="/contact" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
              List Your Property
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-current"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${isMobileMenuOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-black/50 transition-opacity ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMobileMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[300px] bg-white shadow-2xl transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto`}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-gray-900">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-gray-800 font-medium">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Home</Link>
              
              <button 
                onClick={() => {
                    setIsMobileMenuOpen(false);
                    onSearchClick();
                }}
                className="flex items-center gap-2 text-lg text-left"
              >
                  <Search className="h-5 w-5" /> Search
              </button>

              <div>
                <button 
                  onClick={() => setIsPropertiesOpen(!isPropertiesOpen)}
                  className="flex items-center justify-between w-full text-lg mb-2"
                >
                  Properties <ChevronDown className={`h-5 w-5 transition-transform ${isPropertiesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isPropertiesOpen && (
                  <div className="pl-4 flex flex-col gap-3 text-gray-600 text-base border-l-2 border-gray-100 ml-1">
                    <Link to="/properties" onClick={() => setIsMobileMenuOpen(false)}>All Properties</Link>
                    <Link to="/properties?type=Studio" onClick={() => setIsMobileMenuOpen(false)}>Studio</Link>
                    <Link to="/properties?type=1+Bedroom" onClick={() => setIsMobileMenuOpen(false)}>1 Bedroom</Link>
                    <Link to="/properties?type=2+Bedroom" onClick={() => setIsMobileMenuOpen(false)}>2 Bedrooms</Link>
                  </div>
                )}
              </div>

              <Link to="/buildings" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Buildings</Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">About Us</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Contact</Link>
              
              <hr className="border-gray-100 my-2" />
              
              <Link to="/contact" className="bg-blue-600 text-white text-center py-3 rounded-lg font-bold">
                List Your Property
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight mb-6">
              <Building2 className="h-8 w-8 text-blue-500" />
              <span>Luxe<span className="text-blue-500">Estate</span></span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We help you find the perfect place to call home. Whether you're buying, selling, or renting, we're here for you.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/properties" className="hover:text-blue-400 transition-colors">All Properties</Link></li>
              <li><Link to="/buildings" className="hover:text-blue-400 transition-colors">Featured Buildings</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Popular Locations</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/properties?location=Downtown" className="hover:text-blue-400 transition-colors">Downtown Properties</Link></li>
              <li><Link to="/properties?location=Waterfront" className="hover:text-blue-400 transition-colors">Waterfront Apartments</Link></li>
              <li><Link to="/properties?location=Suburbs" className="hover:text-blue-400 transition-colors">Suburban Homes</Link></li>
              <li><Link to="/properties?location=Luxury" className="hover:text-blue-400 transition-colors">Luxury Penthouses</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact & Newsletter</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-1" />
                <span>123 Real Estate Ave, Suite 100<br />New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <a href="tel:+15551234567" className="hover:text-white transition-colors">(555) 123-4567</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <a href="mailto:info@luxeestate.com" className="hover:text-white transition-colors">info@luxeestate.com</a>
              </div>
            </div>
            
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <label className="text-sm font-semibold">Stay Updated</label>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-800 border-none rounded-l-lg px-4 py-2.5 w-full focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500"
                />
                <button className="bg-blue-600 px-4 rounded-r-lg hover:bg-blue-700 transition-colors">Go</button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 LuxeEstate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
