
'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { upcomingEvents, pastActivities, communities, leaderboard, activeMissions } from '@/lib/community-data';
import Image from 'next/image';
import { CommunityStories } from '@/components/community/CommunityStories';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Plus, Trophy, BarChart, Users, Compass, Zap, Target, CalendarClock } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

interface Metric {
  title: string;
  text: string;
}

interface UpcomingEvent {
  id: string;
  title: string;
  location: string;
  time: string;
  participants: number;
  imageUrl: string;
  imageHint: string;
}

function TodayAction() {
  const [event, setEvent] = useState<UpcomingEvent | null>(null);

  useEffect(() => {
    // Find an event for today from the mock data
    const todayEvent = upcomingEvents.find(e => e.time.includes('Today'));
    setEvent(todayEvent || null);
  }, []);

  if (!event) {
    return (
        <div className="metric-card animate-pulse bg-muted/50 border-muted-foreground/20" style={{ padding: '20px', minHeight: '150px' }}>
             <div className="h-7 w-2/3 mx-auto bg-muted-foreground/20 rounded-md"></div>
             <div className="h-5 w-1/2 mx-auto mt-3 bg-muted-foreground/20 rounded-md"></div>
             <div className="h-5 w-1/3 mx-auto mt-2 bg-muted-foreground/20 rounded-md"></div>
        </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden text-white text-center p-5 flex flex-col justify-center items-center backdrop-blur-md bg-black/30 border border-white/20" style={{minHeight: '150px'}}>
      <Image
        src={event.imageUrl}
        alt={event.title}
        fill
        objectFit="cover"
        className="opacity-20 z-0"
        data-ai-hint={event.imageHint}
      />
      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-white drop-shadow-md">🔥 {event.title}</h2>
        <p className="text-lg drop-shadow-sm">🕒 {event.time}</p>
        <p className="text-lg drop-shadow-sm">📍 {event.location}</p>
      </div>
    </div>
  );
}


export default function CommunityPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    async function loadMetrics() {
      if (!user || !firestore) {
        // Set default metrics if user is not logged in
        const defaultMetrics = [
            { title: "0 days", text: "🔥 Active Streak" },
            { title: "0", text: "🎯 Tasks Completed" },
            { title: "12", text: "🧹 Cleanups Done" },
            { title: "53", text: "🌱 Trees Planted" },
            { title: "28", text: "❤️ People Helped" },
            { title: "3", text: "📅 Upcoming Events" }
        ];
        setMetrics(defaultMetrics);
        return;
      }

      const streakRef = doc(firestore, "user_community_streaks", user.uid);
      const streakSnap = await getDoc(streakRef);
      
      let streak = 0;
      let tasks = 0;

      if (streakSnap.exists()) {
          const data = streakSnap.data();
          streak = data.streak_days || 0;
          tasks = data.tasks_completed || 0;
      }

      const userMetrics = [
          { title: streak + " days", text: "🔥 Active Streak" },
          { title: tasks.toString(), text: "🎯 Tasks Completed" },
          { title: "12", text: "🧹 Cleanups Done" },
          { title: "53", text: "🌱 Trees Planted" },
          { title: "28", text: "❤️ People Helped" },
          { title: "3", text: "📅 Upcoming Events" }
      ];
      
      setMetrics(userMetrics);
    }

    loadMetrics();
  }, [user, firestore]);
  
  const handleGroupClick = (groupId: string) => {
    toast({
      title: 'Community Clicked',
      description: `You clicked on community with ID: ${groupId}`,
    });
    // In a real app, you would navigate to the group's page
    // For example: router.push(`/community/${groupId}`);
  };

  return (
    <div className="space-y-8">
      {/* --- TOP SECTION --- */}
      <div className="community-header">
          <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
          <p className="text-muted-foreground">Join forces with your neighbors to create real change.</p>

          <div className="community-buttons">
              <Button variant="outline">
                  <Search className="mr-2 h-4 w-4" />
                  Find a Group
              </Button>
              <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create a Group
              </Button>
          </div>
          
          <div className="feature-boxes">
              <div className="feature-card">
                  <h3 className="flex items-center gap-2 text-primary"><Compass /> Discover & Join</h3>
                  <p className="text-sm text-primary/80">Find local groups dedicated to cleanliness, plantation drives, and social help.</p>
              </div>
              <div className="feature-card">
                  <h3 className="flex items-center gap-2"><Zap /> Earn Points & Streaks</h3>
                  <p className="text-sm text-secondary-foreground/80">Complete tasks, earn 3x points, and climb the leaderboard.</p>
              </div>
              <div className="feature-card">
                  <h3 className="flex items-center gap-2"><Target /> Create & Lead</h3>
                  <p className="text-sm text-secondary-foreground/80">Start your own community group and lead your area.</p>
              </div>
          </div>
      </div>

      <CommunityStories />

      {/* --- MIDDLE SECTION --- */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Nearby Communities</h2>
          <div className="space-y-4">
              {communities.map((community) => (
                  <Card 
                    key={community.id} 
                    className="overflow-hidden transition-shadow hover:shadow-lg cursor-pointer"
                    onClick={() => handleGroupClick(community.id)}
                  >
                      <div className="grid md:grid-cols-12">
                           <div className="md:col-span-4 lg:col-span-3">
                               <div className="relative h-48 md:h-full w-full bg-muted">
                                  <Image src={community.imageUrl} alt={community.name} fill className="object-cover" data-ai-hint={community.imageHint} />
                               </div>
                           </div>
                           <div className="md:col-span-8 lg:col-span-9 flex flex-col">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="font-headline text-lg mb-1">{community.name}</CardTitle>
                                        <div className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">{community.tag}</div>
                                    </div>
                                    <CardDescription>{community.location}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">{community.description}</p>
                                    <div className="flex items-center gap-6 text-sm">
                                        <div className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> {community.members} Members</div>
                                        <div className="flex items-center gap-2"><Trophy className="h-4 w-4 text-primary" /> {community.points} Points</div>
                                    </div>
                                </CardContent>
                                <div className="p-6 pt-0 mt-auto">
                                    <Button className="w-full" onClick={(e) => { e.stopPropagation(); handleGroupClick(community.id)}}>Join Community</Button>
                                </div>
                           </div>
                      </div>
                  </Card>
              ))}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><Trophy className="text-yellow-500"/> Leaderboard</CardTitle>
                  <CardDescription>Top Community Groups</CardDescription>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-4">
                      {leaderboard.map((group, index) => (
                          <li key={group.id} className="flex items-center gap-4">
                              <span className="text-lg font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                              <Avatar>
                                  <AvatarImage src={group.imageUrl} alt={group.name} data-ai-hint={group.imageHint} />
                                  <AvatarFallback>{group.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                  <p className="font-semibold">{group.name}</p>
                                  <p className="text-sm text-muted-foreground">{group.points.toLocaleString()} points</p>
                              </div>
                          </li>
                      ))}
                  </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><Target /> Active Missions</CardTitle>
                  <CardDescription>Tasks happening near you</CardDescription>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-3">
                      {activeMissions.map(mission => (
                          <li key={mission.id} className="p-3 border rounded-lg bg-background">
                              <p className="font-semibold">{mission.title}</p>
                              <p className="text-xs text-muted-foreground mb-2">By {mission.groupName}</p>
                              <div className="flex justify-between items-center">
                                  <span className="text-sm font-bold text-primary">+{mission.points} Points</span>
                                  <Button size="sm" variant="secondary">Do Task</Button>
                              </div>
                          </li>
                      ))}
                  </ul>
              </CardContent>
            </Card>
        </div>
      </div>

      {/* --- BOTTOM SECTION (Instagram Layout) --- */}
      <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">📊 Impact Metrics</h2>
      <div className="metrics-grid" id="metricsGrid">
        {metrics.length > 0 ? (
          metrics.map((m, index) => (
            <div key={index} className="metric-card">
              <h2>{m.title}</h2>
              <p>{m.text}</p>
            </div>
          ))
        ) : (
          [...Array(6)].map((_, i) => (
            <div key={i} className="metric-card animate-pulse bg-muted/50 border-muted-foreground/20">
                <div className="h-7 w-1/2 mx-auto bg-muted-foreground/20 rounded-md"></div>
                <div className="h-5 w-3/4 mx-auto mt-2 bg-muted-foreground/20 rounded-md"></div>
            </div>
          ))
        )}
      </div>

      <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">🔥 Today’s Actions Near You</h2>
      <TodayAction />

      <h2 className="text-2xl font-bold tracking-tight my-4 font-headline">📸 Recent Community Activity</h2>
      <div className="activity-grid" id="activityGrid">
        {pastActivities.map(activity => (
            <div key={activity.id} className="activity-card">
                <Image src={activity.imageUrl} alt={activity.description} width={300} height={300} data-ai-hint={activity.imageHint} />
                <div className="caption">{activity.description}</div>
            </div>
        ))}
      </div>
    </div>
  );
}
