import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Contact } from './pages/Contact';
import { BuildingDetail } from './pages/BuildingDetail';
import { buildings } from './services/data';

// Placeholder components for routes not fully implemented in this demo scope
const Buildings = () => {
    // A simple list to navigate to detail for demo purposes
    
    return (
        <div className="pt-32 pb-16 container mx-auto px-4">
            <h1 className="text-3xl font-bold mb-8">Featured Buildings</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {buildings.map((b: any) => (
                    <Link to={`/buildings/${b.id}`} key={b.id} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                        <div className="aspect-video relative overflow-hidden">
                            <img src={b.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={b.name} />
                        </div>
                        <div className="p-6">
                            <h3 className="font-bold text-xl mb-2 group-hover:text-blue-600 transition-colors">{b.name}</h3>
                            <p className="text-gray-500">{b.location}</p>
                            <div className="mt-4 flex justify-between text-sm font-medium text-gray-700">
                                <span>{b.unitsAvailable} Units Available</span>
                                <span className="text-blue-600">From ${b.minPrice}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

const About = () => <div className="pt-32 pb-16 container mx-auto px-4 text-center"><h1 className="text-3xl font-bold">About Us</h1><p className="mt-4 text-gray-600">This page is under construction for the demo.</p></div>;
const NotFound = () => <div className="pt-32 pb-16 container mx-auto px-4 text-center"><h1 className="text-3xl font-bold">404 - Page Not Found</h1><p className="mt-4 text-gray-600">The page you are looking for does not exist.</p></div>;

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetail />} />
          <Route path="/buildings" element={<Buildings />} />
          <Route path="/buildings/:id" element={<BuildingDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;