import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Search, Map as MapIcon, Layers } from 'lucide-react';

// Use a placeholder or public token
// @ts-ignore
mapboxgl.accessToken = import.meta.env?.VITE_MAPBOX_TOKEN || 'pk.eyJ1Ijoic29sYXJkZXNpZ25lciIsImEiOiJjbHRuZXA0YTMwMHBqMmptb3p6eHh4eHh4In0.placeholder';

interface MapPickerProps {
  onLocationSelect: (location: { lat: number, lng: number, address: string }) => void;
  onPolygonComplete: (vertices: { x: number, z: number }[]) => void;
}

export default function MapPicker({ onLocationSelect, onPolygonComplete }: MapPickerProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-v9',
      center: [-74.5, 40],
      zoom: 18,
      pitch: 45,
    });

    map.current.addControl(new mapboxgl.NavigationControl());

    map.current.on('click', (e) => {
      // Basic implementation: click to set center or start polygon
      console.log('Map clicked', e.lngLat);
    });

    return () => map.current?.remove();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, use Mapbox Geocoding API here
    console.log('Searching for:', search);
  };

  return (
    <div className="relative w-full h-full bg-zinc-900 overflow-hidden rounded-xl border border-white/10">
      <div className="absolute top-4 left-4 z-10 w-80">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search location..."
            className="w-full bg-black/60 backdrop-blur-md border border-white/20 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>
      </div>

      <div ref={mapContainer} className="w-full h-full" />

      <div className="absolute bottom-4 left-4 z-10 flex gap-2">
         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
            <MapIcon className="w-4 h-4" />
            Set Location
         </button>
         <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors border border-white/10">
            <Layers className="w-4 h-4" />
            Draw Roof
         </button>
      </div>

      <div className="absolute inset-0 pointer-events-none border-2 border-blue-500/20 rounded-xl" />
    </div>
  );
}
