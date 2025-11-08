
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Bot, BookCopy, ArrowRight, Lightbulb, TrendingUp } from 'lucide-react';
import { IssueStatusChart } from '@/components/analytics/issue-status-chart';
import { issues } from '@/lib/data';
import { useYuktiBot } from '@/context/yukti-bot-context';
import { IssueList } from '@/components/issues/issue-list';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import React, { useState, useEffect } from 'react';

const trendingData = [
    {
        title: "Clean Water Mission",
        description: "Providing safe drinking water across rural districts.",
        status: "Ongoing",
    },
    {
        title: "Green City Initiative",
        description: "New tree plantation and park restoration drives started in 12 cities.",
        status: "Active",
    },
    {
        title: "Metro Expansion Phase 3",
        description: "Connecting new routes to improve city transport and reduce traffic.",
        status: "Approved",
    },
    {
        title: "Digital Governance Drive",
        description: "Encouraging citizens to report civic issues online for faster action.",
        status: "Launched",
    }
];

const dailyContentList = [
    {
        type: 'Quote',
        content: 'Every citizen’s voice shapes governance.'
    },
    {
        type: 'Fact',
        content: '1 in 5 civic issues reported online are resolved within 7 days.'
    },
    {
        type: 'Quote',
        content: 'Transparency is the foundation of trust between people and the government.'
    },
    {
        type: 'Fact',
        content: 'India spends over ₹10,000 crore annually on urban development projects.'
    }
];


export default function DashboardPage() {
  const { setYuktiOpen } = useYuktiBot();
  const latestIssues = [...issues].sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime()).slice(0, 3);
  const [dailyContent, setDailyContent] = useState(dailyContentList[0]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Cycle through quotes daily
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setDailyContent(dailyContentList[dayOfYear % dailyContentList.length]);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Overview of community issues and activities.</p>
        </div>
        <Link href="/report" passHref>
          <Button>
            <PlusCircle />
            Report a New Issue
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><TrendingUp /> Trending Issues & New Schemes</CardTitle>
            </CardHeader>
            <CardContent>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {trendingData.map((item, index) => (
                        <CarouselItem key={index} className="md:basis-1/2">
                            <div className="p-1">
                                <Card className="h-full flex flex-col justify-between">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-base font-semibold leading-tight">{item.title}</CardTitle>
                                            <Badge variant="secondary">{item.status}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xs text-muted-foreground line-clamp-2 h-8">{item.description}</p>
                                        <Button variant="link" className="px-0 h-auto mt-2 text-xs">
                                            View Details <ArrowRight className="ml-1 h-3 w-3"/>
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </CardContent>
        </Card>
        
        <Card className="lg:col-span-1 flex flex-col justify-center">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Lightbulb /> Civic Quote / Fact of the Day</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                {isClient ? (
                    <div className="fade-in">
                        <p className="text-lg italic text-foreground">&ldquo;{dailyContent.content}&rdquo;</p>
                        <p className="text-xs text-muted-foreground mt-2">- {dailyContent.type} of the Day -</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="h-5 w-3/4 mx-auto bg-muted rounded-full animate-pulse" />
                        <div className="h-3 w-1/4 mx-auto bg-muted rounded-full animate-pulse" />
                    </div>
                )}
            </CardContent>
        </Card>

      </div>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Issue Status Overview</CardTitle>
            <CardDescription>A real-time look at the status of all reported issues.</CardDescription>
        </CardHeader>
        <CardContent>
            <IssueStatusChart issues={issues} />
        </CardContent>
      </Card>
      
      <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Latest Issues</h2>
          <IssueList issues={latestIssues} />
      </div>

       <style jsx>{`
        .fade-in {
          animation: fadeIn 1s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
