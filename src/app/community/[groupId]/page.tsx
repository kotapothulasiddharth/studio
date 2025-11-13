
'use client';

import { notFound } from 'next/navigation';
import { communities } from '@/lib/community-data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronsLeft } from 'lucide-react';

export default function CommunityGroupPage({ params }: { params: { groupId: string } }) {
  const community = communities.find((c) => c.id === params.groupId);

  if (!community) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/community">
            <ChevronsLeft className="mr-2 h-4 w-4" />
            Back to Community Hub
          </Link>
        </Button>
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">{community.name}</h1>
        <p className="text-muted-foreground">Details for community group ID: {params.groupId}</p>
        <p className="mt-4">This is a placeholder page for the group details. More content will be added soon!</p>
      </div>
    </div>
  );
}
