
'use client';

import { useEffect, useRef } from 'react';
import type { Issue } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Milestone, Trash2, Droplets, Zap, Shapes } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';

const categoryIcons: Record<Issue['category'], string> = {
  Roads: 'M18 10h-1.26A8 8 0 1 0 4 16.25V18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5a3 3 0 0 0-3-3z', // Milestone
  Waste: 'M10 5.5v.5h4v-.5a2.5 2.5 0 0 0-5 0zm-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.5h2V10a1 1 0 0 1-1 1h-1v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5H5a1 1 0 0 1-1-1V7.5h2z', // Trash2
  Water: 'M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z', // Droplets
  Electricity: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', // Zap
  Other: 'M21.28 10.72L12 21.92l-9.28-9.28a6 6 0 0 1 8.49-8.49l.79.79.79-.79a6 6 0 0 1 8.49 8.49z', // Shapes (Heart for other)
};

const categoryColors: Record<Issue['category'], string> = {
  Roads: '#3b82f6', // blue-500
  Waste: '#22c55e', // green-500
  Water: '#06b6d4', // cyan-500
  Electricity: '#eab308', // yellow-500
  Other: '#6b7280', // gray-500
};

export function MapView({ issues }: { issues: Issue[] }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    // Function to initialize the map
    const initMap = (lat: number, lng: number) => {
      if (mapRef.current && !mapInstance.current) {
        const map = new google.maps.Map(mapRef.current, {
          center: { lat, lng },
          zoom: 12,
          mapId: 'INDIA_INSIGHTS_MAP',
          mapTypeControl: false,
          streetViewControl: false,
        });
        mapInstance.current = map;
        addMarkers(map);
      }
    };

    // Function to add markers to the map
    const addMarkers = (map: google.maps.Map) => {
      issues.forEach((issue) => {
        if (!issue.location?.lat || !issue.location?.lng) return;
        
        const markerIcon = {
          path: categoryIcons[issue.category],
          fillColor: categoryColors[issue.category],
          fillOpacity: 1,
          strokeWeight: 0,
          rotation: 0,
          scale: 1.2,
          anchor: new google.maps.Point(12, 12),
        };

        const marker = new google.maps.Marker({
          position: { lat: issue.location.lat, lng: issue.location.lng },
          map: map,
          title: issue.title,
          icon: markerIcon,
        });

        const infoWindowContent = ReactDOMServer.renderToString(
            <div style={{ padding: '5px', fontFamily: 'sans-serif', maxWidth: '250px' }}>
                <img src={issue.imageUrl} alt={issue.title} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px' }} />
                <h3 style={{ margin: '8px 0 4px', fontSize: '16px', fontWeight: 'bold' }}>{issue.title}</h3>
                <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{issue.description}</p>
                <a href={`/issues/${issue.id}`} style={{ display: 'block', width: '100%', padding: '8px', background: '#00B8D9', color: 'white', border: 'none', borderRadius: '8px', textDecoration: 'none', textAlign: 'center' }}>
                    View Details
                </a>
            </div>
        );

        const infoWindow = new google.maps.InfoWindow({
          content: infoWindowContent,
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });
      });
    };

    // Get user's location or default
    if (typeof window !== 'undefined' && window.google) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    initMap(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    initMap(28.6139, 77.2090); // Default to Delhi
                }
            );
        } else {
             initMap(28.6139, 77.2090); // Default to Delhi
        }
    }

  }, [issues]);

  return (
    <Card>
      <CardContent className="p-0">
        <div ref={mapRef} style={{ height: '80vh', width: '100%', borderRadius: '12px' }} />
      </CardContent>
    </Card>
  );
}
