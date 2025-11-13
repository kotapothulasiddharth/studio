
'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type { Issue } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import ReactDOMServer from 'react-dom/server';
import { MarkerClusterer } from '@googlemaps/markerclusterer';
import { Button } from '../ui/button';
import { Layers, Dot, WholeWord, Heat, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';


const categoryIcons: Record<Issue['category'], string> = {
  Roads: 'M18 10h-1.26A8 8 0 1 0 4 16.25V18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5a3 3 0 0 0-3-3z',
  Waste: 'M10 5.5v.5h4v-.5a2.5 2.5 0 0 0-5 0zm-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.5h2V10a1 1 0 0 1-1 1h-1v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5H5a1 1 0 0 1-1-1V7.5h2z',
  Water: 'M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z',
  Electricity: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  Other: 'M21.28 10.72L12 21.92l-9.28-9.28a6 6 0 0 1 8.49-8.49l.79.79.79-.79a6 6 0 0 1 8.49 8.49z',
};

const categoryColors: Record<Issue['category'], string> = {
  Roads: 'hsl(var(--chart-1))',
  Waste: 'hsl(var(--chart-2))',
  Water: 'hsl(var(--chart-3))',
  Electricity: 'hsl(var(--chart-4))',
  Other: 'hsl(var(--chart-5))',
};

type ViewMode = 'markers' | 'clusters' | 'heatmap';

export function MapView({ issues }: { issues: Issue[] }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const markerClustererRef = useRef<MarkerClusterer | null>(null);
  const heatmapRef = useRef<google.maps.visualization.HeatmapLayer | null>(null);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('clusters');

  const clearMap = useCallback(() => {
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];
    markerClustererRef.current?.clearMarkers();
    heatmapRef.current?.setMap(null);
    infoWindowRef.current?.close();
  }, []);
  
  const setupMap = useCallback((mode: ViewMode, map: google.maps.Map, issues: Issue[]) => {
    clearMap();
    const locations = issues
        .map(issue => new google.maps.LatLng(issue.location.lat, issue.location.lng))
        .filter(loc => loc.lat() && loc.lng());

    if (mode === 'heatmap') {
      if (!heatmapRef.current) {
        heatmapRef.current = new google.maps.visualization.HeatmapLayer({
            data: locations,
            radius: 20
        });
      }
      heatmapRef.current.setData(locations);
      heatmapRef.current.setMap(map);
    } else {
      const allMarkers = issues.map(issue => {
        if (!issue.location?.lat || !issue.location?.lng) return null;
        
        const markerIcon = {
          path: categoryIcons[issue.category],
          fillColor: categoryColors[issue.category],
          fillOpacity: 1,
          strokeWeight: 1,
          strokeColor: '#ffffff',
          rotation: 0,
          scale: 1.2,
          anchor: new google.maps.Point(12, 12),
        };

        const marker = new google.maps.Marker({
          position: { lat: issue.location.lat, lng: issue.location.lng },
          title: issue.title,
          icon: markerIcon,
        });

        marker.addListener('click', () => {
           const infoWindowContent = ReactDOMServer.renderToString(
             <div style={{ padding: '5px', fontFamily: 'sans-serif', maxWidth: '250px' }}>
                <img src={issue.imageUrl} alt={issue.title} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px' }} data-ai-hint={issue.imageHint} />
                <h3 style={{ margin: '8px 0 4px', fontSize: '16px', fontWeight: 'bold' }}>{issue.title}</h3>
                <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{issue.description}</p>
                <a href={`/issues/${issue.id}`} style={{ display: 'block', width: '100%', padding: '8px', background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', border: 'none', borderRadius: '8px', textDecoration: 'none', textAlign: 'center' }}>
                    View Details
                </a>
            </div>
          );
          
          if (!infoWindowRef.current) {
            infoWindowRef.current = new google.maps.InfoWindow();
          }
          infoWindowRef.current.setContent(infoWindowContent);
          infoWindowRef.current.open(map, marker);
        });
        
        return marker;
      }).filter((m): m is google.maps.Marker => !!m);

      markersRef.current = allMarkers;

      if (mode === 'clusters') {
        if (!markerClustererRef.current) {
           markerClustererRef.current = new MarkerClusterer({ map, markers: allMarkers });
        } else {
            markerClustererRef.current.clearMarkers();
            markerClustererRef.current.addMarkers(allMarkers);
        }
      } else { // 'markers' mode
        allMarkers.forEach(marker => marker.setMap(map));
      }
    }
  }, [clearMap]);

  useEffect(() => {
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
        setupMap(viewMode, map, issues);
      }
    };
    
    if (typeof window !== 'undefined' && window.google) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => initMap(position.coords.latitude, position.coords.longitude),
                () => initMap(28.6139, 77.2090)
            );
        } else {
             initMap(28.6139, 77.2090);
        }
    }
  }, []);

  useEffect(() => {
    if (mapInstance.current) {
        setupMap(viewMode, mapInstance.current, issues);
    }
  }, [issues, viewMode, setupMap]);

  const handleRefresh = () => {
    toast({
      title: "Map Data Refreshed",
      description: "The issue data on the map has been updated.",
    });
     if (mapInstance.current) {
        setupMap(viewMode, mapInstance.current, issues);
    }
  }


  return (
    <Card className='relative'>
      <CardContent className="p-0">
        <div ref={mapRef} style={{ height: '80vh', width: '100%', borderRadius: '12px' }} />
      </CardContent>
      <div className="absolute top-4 left-4 flex flex-col gap-2">
         <div className="bg-background rounded-lg p-1 shadow-lg flex gap-1">
            <Button
                variant={viewMode === 'markers' ? 'secondary' : 'ghost'}
                size="sm"
                className={cn("gap-1", viewMode === 'markers' && 'bg-primary/20 text-primary-foreground')}
                onClick={() => setViewMode('markers')}
            >
                <Dot /> Markers
            </Button>
            <Button
                variant={viewMode === 'clusters' ? 'secondary' : 'ghost'}
                size="sm"
                 className={cn("gap-1", viewMode === 'clusters' && 'bg-primary/20 text-primary-foreground')}
                onClick={() => setViewMode('clusters')}
            >
                <Layers /> Clusters
            </Button>
            <Button
                variant={viewMode === 'heatmap' ? 'secondary' : 'ghost'}
                size="sm"
                 className={cn("gap-1", viewMode === 'heatmap' && 'bg-primary/20 text-primary-foreground')}
                onClick={() => setViewMode('heatmap')}
            >
                <Heat /> Heatmap
            </Button>
        </div>
      </div>
      <div className="absolute top-4 right-4">
        <Button variant="outline" size="sm" onClick={handleRefresh} className="bg-background/80 backdrop-blur-sm">
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh Data
        </Button>
      </div>
    </Card>
  );
}
