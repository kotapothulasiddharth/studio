'use client';

import { notFound } from 'next/navigation';
import { communities, groupTasks, pastActivities } from '@/lib/community-data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronsLeft, Calendar, Award, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';

export default function CommunityGroupPage({ params }: { params: { groupId: string } }) {
  const community = communities.find((c) => c.id === params.groupId);
  const tasks = groupTasks.filter(t => t.groupId === params.groupId);
  const activities = pastActivities.filter(a => a.groupId === params.groupId);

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
        <p className="text-muted-foreground">{community.location}</p>
        <p className="mt-4 max-w-2xl mx-auto">{community.description}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline text-center">Group Tasks</h2>
            {tasks.length > 0 ? (
               <div className="space-y-4">
                {tasks.map(task => (
                  <Card key={task.id} className="task-card">
                    <CardHeader>
                      <CardTitle className="text-lg">{task.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 h-10">{task.description}</p>
                      <div className="flex justify-between items-center text-sm">
                         <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {task.deadline}</span>
                         <span className="flex items-center gap-1.5 font-bold text-primary"><Award className="h-4 w-4" /> {task.rewardPoints} Points</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No active tasks for this group.</p>
            )}
        </div>
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline text-center">Recent Activity</h2>
            {activities.length > 0 ? (
                <div className="space-y-4">
                    {activities.map(activity => (
                        <Card key={activity.id} className="overflow-hidden">
                            <CardContent className="p-0">
                                <div className="relative h-48 w-full">
                                    <Image src={activity.imageUrl} alt={activity.description} layout="fill" objectFit="cover" data-ai-hint={activity.imageHint} />
                                </div>
                                <div className="p-4">
                                    <p className="text-sm font-medium">{activity.description}</p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-2">
                                        <Clock className="h-3 w-3" />
                                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <p className="text-center text-muted-foreground">No recent activity for this group.</p>
            )}
        </div>
      </div>

    </div>
  );
}
