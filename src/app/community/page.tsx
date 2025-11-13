
'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { upcomingEvents, pastActivities } from '@/lib/community-data';
import Image from 'next/image';
import { CommunityStories } from '@/components/community/CommunityStories';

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
    <div className="relative rounded-2xl overflow-hidden text-white text-center p-5 flex flex-col justify-center items-center" style={{minHeight: '150px'}}>
      <Image
        src={event.imageUrl}
        alt={event.title}
        fill
        objectFit="cover"
        className="opacity-40"
        data-ai-hint={event.imageHint}
      />
       <div className="absolute inset-0 bg-black/40"></div>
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
          <p className="text-muted-foreground">Join forces with your neighbors to create real change.</p>
        </div>
      </div>
      
      <CommunityStories />

      <h2>📊 Impact Metrics</h2>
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

      <h2>📅 Today's Action</h2>
      <TodayAction />

      <h2>📸 Community Activity</h2>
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
