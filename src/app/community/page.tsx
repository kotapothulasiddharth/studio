
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MapPin, PlusCircle } from 'lucide-react';
import Image from 'next/image';

const communities = [
    {
        id: 'comm-1',
        name: 'Koramangala Clean-Up Crew',
        location: 'Bengaluru, Karnataka',
        members: 128,
        description: 'Dedicated to keeping the streets and parks of Koramangala clean. We organize weekly clean-up drives and awareness campaigns.',
        imageUrl: 'https://picsum.photos/seed/comm1/600/400',
        imageHint: 'group people cleaning',
    },
    {
        id: 'comm-2',
        name: 'Andheri West Pothole Fixers',
        location: 'Mumbai, Maharashtra',
        members: 75,
        description: 'A group of proactive citizens identifying and reporting road-related issues to the BMC. We believe in action!',
        imageUrl: 'https://picsum.photos/seed/comm2/600/400',
        imageHint: 'city street road',
    },
    {
        id: 'comm-3',
        name: 'Delhi Green Warriors',
        location: 'New Delhi, Delhi',
        members: 210,
        description: 'Focused on increasing the green cover in Delhi. We conduct tree plantation drives and advocate for sustainable policies.',
        imageUrl: 'https://picsum.photos/seed/comm3/600/400',
        imageHint: 'forest trees',
    },
];

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Community Circles</h1>
          <p className="text-muted-foreground">Join local groups to discuss issues and organize events.</p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create a New Circle
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map((community) => (
          <Card key={community.id} className="overflow-hidden flex flex-col">
            <div className="relative h-40 w-full">
              <Image
                src={community.imageUrl}
                alt={community.name}
                fill
                className="object-cover"
                data-ai-hint={community.imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-lg">{community.name}</CardTitle>
              <CardDescription className="flex items-center gap-1 text-xs">
                <MapPin className="h-3 w-3" />
                {community.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-3 flex-grow">{community.description}</p>
              <div className="flex items-center gap-4 text-sm mt-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{community.members} members</span>
                  </div>
              </div>
            </CardContent>
            <div className="p-6 pt-0">
                <Button className="w-full">Join Circle</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
