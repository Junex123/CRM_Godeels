'use client';

import { useEffect, useRef, useState } from 'react';
import maplibregl, { type Map as MapLibreMap, type Marker } from 'maplibre-gl';

type PropertyPin = {
  id: string;
  name: string;
  area: string;
  bhk: string;
  price: number;
  status: string;
  coordinates: [number, number];
};

const samplePins: PropertyPin[] = [
  { id: 'GD-001', name: 'Skyline Residency', area: 'Virar West', bhk: '2 BHK', price: 7200000, status: 'Available', coordinates: [72.8114, 19.4559] },
  { id: 'GD-002', name: 'Greenwood Heights', area: 'Vasai East', bhk: '3 BHK', price: 11800000, status: 'Available', coordinates: [72.8397, 19.3919] },
  { id: 'GD-003', name: 'Lodha Amara', area: 'Thane', bhk: '2 BHK', price: 13500000, status: 'On hold', coordinates: [72.9781, 19.2183] },
];

const localityCenters: Record<string, [number, number]> = {
  'virar west': [72.8114, 19.4559],
  'virar': [72.8114, 19.4559],
  'vasai east': [72.8397, 19.3919],
  'vasai': [72.8397, 19.3919],
  'thane': [72.9781, 19.2183],
  'nalasopara': [72.7895, 19.4167],
  'mira road': [72.8697, 19.2813],
  'mumbai': [72.8777, 19.076],
};

function formatPrice(value: number) {
  return value >= 10000000 ? `₹${(value / 10000000).toFixed(2)} Cr` : `₹${(value / 100000).toFixed(0)} L`;
}

export default function PropertyMap({ area }: { area: string }) {
  const mapNode = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState('');

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapNode.current,
      center: [72.8114, 19.4559],
      zoom: 10,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
          },
        },
        layers: [{ id: 'osm-raster', type: 'raster', source: 'osm' }],
      },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.on('load', () => {
      setMapReady(true);
      samplePins.forEach((property) => {
        const popup = new maplibregl.Popup({ offset: 18, closeButton: true }).setHTML(
          `<div class="godeels-map-popup"><strong>${property.name}</strong><span>${property.area} · ${property.bhk}</span><b>${formatPrice(property.price)}</b><small>${property.status} · Sample inventory</small></div>`,
        );
        const marker = new maplibregl.Marker({ color: property.status === 'Available' ? '#2f8068' : '#b17b3e' })
          .setLngLat(property.coordinates)
          .setPopup(popup)
          .addTo(map);
        markersRef.current.push(marker);
      });
    });
    map.on('error', () => setMapError('Map tiles could not be loaded. Check your connection or tile-provider availability.'));
    mapRef.current = map;

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const normalized = area.trim().toLowerCase();
    const center = Object.entries(localityCenters).find(([name]) => normalized.includes(name) || name.includes(normalized))?.[1];
    if (center) map.flyTo({ center, zoom: normalized.includes('mumbai') ? 10 : 12, essential: true });
  }, [area, mapReady]);

  return (
    <section className="property-map-card" aria-label="Property location map">
      <div className="property-map-heading">
        <div><strong>Property map</strong><span>Approximate locality pins · demonstration inventory</span></div>
        <span className="map-provider-tag">MapLibre · OpenStreetMap</span>
      </div>
      <div className="property-map-canvas" ref={mapNode} />
      {mapError && <p className="map-error" role="status">{mapError}</p>}
      <div className="property-map-legend"><span><i className="available-dot" /> Available</span><span><i className="hold-dot" /> On hold</span><small>Pin locations represent locality centres, not verified building coordinates.</small></div>
    </section>
  );
}
