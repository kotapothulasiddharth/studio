
'use client';

import { Issue } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { MapPin, Milestone, Trash2, Droplets, Zap, Shapes } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface MapViewProps {
  issues: Issue[];
}

const categoryIcons: Record<Issue['category'], React.ReactElement> = {
  Roads: <Milestone className="h-4 w-4" />,
  Waste: <Trash2 className="h-4 w-4" />,
  Water: <Droplets className="h-4 w-4" />,
  Electricity: <Zap className="h-4 w-4" />,
  Other: <Shapes className="h-4 w-4" />,
};

const categoryColors: Record<Issue['category'], string> = {
  Roads: 'bg-blue-500/80 border-blue-700',
  Waste: 'bg-green-500/80 border-green-700',
  Water: 'bg-cyan-500/80 border-cyan-700',
  Electricity: 'bg-yellow-500/80 border-yellow-700',
  Other: 'bg-gray-500/80 border-gray-700',
};

// Simplified coordinate conversion for India map
// Boundaries: Lat (6.7, 35.5), Lng (68.1, 97.4)
const latMin = 6.7;
const latMax = 35.5;
const lngMin = 68.1;
const lngMax = 97.4;

const convertCoordsToPercent = (lat: number, lng: number) => {
  const x = ((lng - lngMin) / (lngMax - lngMin)) * 100;
  const y = ((latMax - lat) / (latMax - latMin)) * 100;
  return { x, y };
};

export function MapView({ issues }: MapViewProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Mercator_projection_SW.jpg"
            alt="Map of India"
            layout="fill"
            objectFit="cover"
            className="opacity-20"
          />
          <TooltipProvider>
            <div className="absolute inset-0">
              {issues.map((issue) => {
                const { x, y } = convertCoordsToPercent(issue.location.lat, issue.location.lng);
                return (
                  <Tooltip key={issue.id} delayDuration={100}>
                    <TooltipTrigger asChild>
                      <Link href={`/issues/${issue.id}`}>
                        <div
                          className={cn(
                            "absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white border-2 animate-pulse",
                            categoryColors[issue.category]
                          )}
                          style={{ left: `${x}%`, top: `${y}%` }}
                        >
                          {categoryIcons[issue.category]}
                        </div>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-semibold">{issue.title}</p>
                      <p className="text-sm text-muted-foreground">{issue.category} in {issue.location.name}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}
