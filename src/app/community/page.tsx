'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MapPin, PlusCircle, Search, Trophy, Star, CalendarClock, Camera, Target, Leaf } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { communities, leaderboard, upcomingEvents, pastActivities, activeMissions } from '@/lib/community-data';
import { Separator } from '@/components/ui/separator';
import { formatDistanceToNow } from 'date-fns';

function CommunityCard({ community }: { community: (typeof communities)[0] }) {
    return (
        <Card className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:border-primary/50">
            <div className="relative h-40 w-full bg-muted">
                <Image
                    src={community.imageUrl}
                    alt={community.name}
                    fill
                    className="object-cover"
                    data-ai-hint={community.imageHint}
                />
            </div>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <CardTitle className="font-headline text-lg">{community.name}</CardTitle>
                    <Badge variant="outline">{community.tag}</Badge>
                </div>
                <CardDescription className="flex items-center gap-1 text-xs pt-1">
                    <MapPin className="h-3 w-3" />
                    {community.location}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
                <p className="text-sm text-muted-foreground line-clamp-2 flex-grow">{community.description}</p>
                <div className="flex items-center justify-between text-sm mt-4 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-primary" />
                        <span>{community.members} members</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-amber-500">
                        <Star className="h-4 w-4" />
                        <span>{community.points} pts</span>
                    </div>
                </div>
            </CardContent>
            <div className="p-6 pt-0">
                <Button className="w-full">Join Community</Button>
            </div>
        </Card>
    )
}

function StreakProgress() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <span className="text-2xl">🔥</span> Your Community Streak
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Days Active</span>
                    <span className="font-bold">4 days</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tasks Completed</span>
                    <span className="font-bold">7 tasks</span>
                </div>
                 <Button variant="link" className="px-0 h-auto text-xs">View my history</Button>
            </CardContent>
        </Card>
    )
}

function Leaderboard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Trophy className="text-amber-400" /> Leaderboard
                </CardTitle>
                <CardDescription>Most active communities in your district.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {leaderboard.map((item, index) => (
                        <li key={item.id} className="flex items-center gap-4">
                            <span className="font-bold text-lg w-6 text-center text-muted-foreground">{index + 1}</span>
                             <Avatar className="h-10 w-10 border">
                                <AvatarImage src={item.imageUrl} alt={item.name} data-ai-hint={item.imageHint}/>
                                <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.location}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-amber-500">{item.points} pts</p>
                                <p className="text-xs text-muted-foreground">{item.members} members</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}

function UpcomingEvents() {
    return (
        <div className="mt-8">
             <h2 className="text-2xl font-bold tracking-tight font-headline mb-4">Today’s Community Activities</h2>
             <div className="space-y-4">
                {upcomingEvents.map(event => (
                    <Card key={event.id} className="transition-all duration-300 hover:shadow-lg hover:border-primary/30">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted">
                                 <Image
                                    src={event.imageUrl}
                                    alt={event.title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={event.imageHint}
                                />
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold">{event.title}</p>
                                <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                                    <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {event.location}</span>
                                    <span className="flex items-center gap-1.5"><CalendarClock className="h-3 w-3" /> {event.time}</span>
                                    <span className="flex items-center gap-1.5"><Users className="h-3 w-3" /> {event.participants} volunteers</span>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">Join Event</Button>
                        </CardContent>
                    </Card>
                ))}
             </div>
        </div>
    )
}

function PastActivityFeed() {
    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold tracking-tight font-headline mb-4">Past Activity Feed</h2>
            <div className="space-y-6">
                {pastActivities.map(activity => (
                    <Card key={activity.id} className="overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3">
                             <div className="md:col-span-1">
                                <div className="relative h-48 md:h-full w-full bg-muted">
                                    <Image
                                        src={activity.imageUrl}
                                        alt={activity.description}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={activity.imageHint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-3 text-white">
                                        <p className="text-xs font-semibold flex items-center gap-1"><Camera className="w-3 h-3" /> Photo from the event</p>
                                    </div>
                                </div>
                            </div>
                            <div className="md:col-span-2 p-4">
                                <p className="text-xs text-muted-foreground mb-1">{formatDistanceToNow(activity.timestamp, { addSuffix: true })} - <span className="font-semibold text-primary">{activity.groupName}</span></p>
                                <p className="font-semibold text-foreground mb-2">{activity.description}</p>
                                <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded-md">
                                    <span className="font-bold text-foreground">{activity.memberCount} members</span> completed this activity and earned <span className="font-bold text-amber-500">{activity.pointsEarned} points</span> for their community!
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}

function ActiveMissions() {
    const missionIcons: { [key: string]: React.ReactNode } = {
        'default': <Target className="w-5 h-5 text-primary" />,
        'Plant': <Leaf className="w-5 h-5 text-green-500" />,
        'Clean': <Search className="w-5 h-5 text-blue-500" />,
    };

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                   <Target /> Active Missions
                </CardTitle>
                <CardDescription>Help your community and earn points!</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {activeMissions.map(mission => (
                        <li key={mission.id}>
                            <Card className="bg-muted/50">
                                <CardContent className="p-3 flex items-center gap-3">
                                    <div className="p-2 bg-background rounded-full">
                                        {missionIcons[mission.icon] || missionIcons['default']}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{mission.title}</p>
                                        <p className="text-xs text-muted-foreground">by {mission.groupName}</p>
                                        <p className="text-xs font-bold text-amber-500 mt-1">Reward: {mission.points} points</p>
                                    </div>
                                    <Button size="sm" variant="outline">Do Task</Button>
                                </CardContent>
                            </Card>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
          <p className="text-muted-foreground">Join forces with your neighbors to create real change.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <Search className="mr-2 h-4 w-4" />
                Find a Group
            </Button>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create a Group
            </Button>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight font-headline mb-4 flex items-center gap-2"><MapPin/> Nearby Communities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {communities.map((community) => (
                    <CommunityCard key={community.id} community={community} />
                ))}
            </div>
            <UpcomingEvents />
            <PastActivityFeed />
        </div>
        <div className="lg:col-span-1 space-y-8">
            <StreakProgress />
            <Leaderboard />
            <ActiveMissions />
        </div>
      </div>
    </div>
  );
}
