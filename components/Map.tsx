import React, { useEffect, useRef, useState } from 'react';

interface MapProps {
  lat: number;
  lng: number;
  zoom?: number;
}

declare global {
  interface Window {
    google: any;
  }
}

export const Map: React.FC<MapProps> = ({ lat, lng, zoom = 15 }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let checkInterval: any;

    const initMap = () => {
      if (!mapRef.current) return;
      try {
        const map = new window.google.maps.Map(mapRef.current, {
          center: { lat, lng },
          zoom: zoom,
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: true,
          styles: [
            {
              "featureType": "poi",
              "elementType": "labels",
              "stylers": [{ "visibility": "off" }]
            }
          ]
        });

        new window.google.maps.Marker({
          position: { lat, lng },
          map: map,
          animation: window.google.maps.Animation.DROP,
          title: 'Location',
        });
        
        setLoading(false);
      } catch (e) {
        console.error("Error creating map instance:", e);
        setError(true);
        setLoading(false);
      }
    };

    if (typeof window.google === 'undefined') {
      // Poll for the script to load
      checkInterval = setInterval(() => {
        if (typeof window.google !== 'undefined') {
          clearInterval(checkInterval);
          initMap();
        }
      }, 100);

      // Timeout after 5 seconds
      setTimeout(() => {
        clearInterval(checkInterval);
        if (typeof window.google === 'undefined') {
          setError(true);
          setLoading(false);
        }
      }, 5000);
    } else {
      // Slight delay to ensure DOM is ready if needed, or consistent behavior
      setTimeout(initMap, 100);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, [lat, lng, zoom]);

  if (loading) {
    return (
      <div className="w-full h-full bg-gray-200 animate-pulse rounded-xl flex items-center justify-center text-gray-400">
         <span className="sr-only">Loading map...</span>
      </div>
    );
  }

  if (error) {
     return (
       <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center rounded-xl text-gray-500 p-8 text-center border-2 border-dashed border-gray-300">
         <p className="font-bold mb-2">Map Unavailable</p>
         <p className="text-sm">We couldn't load the map. Please try refreshing the page.</p>
       </div>
     );
  }

  return <div ref={mapRef} className="w-full h-full rounded-xl" />;
};