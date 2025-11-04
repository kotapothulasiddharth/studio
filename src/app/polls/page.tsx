'use client';

import { WeeklyPoll } from "@/components/polls/weekly-poll";
import { polls, issues } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { IssueCategoryChart } from "@/components/analytics/issue-category-chart";

export default function PollsPage() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const calculateDaysLeft = (endsAt: Date) => {
        const days = Math.round((new Date(endsAt).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
        return days > 0 ? `${days} days` : 'ended';
    }

    if (!isClient) {
        return null; // or a loading skeleton
    }
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Community Polls & Insights</h1>
                <p className="text-muted-foreground">Make your voice heard and see what's trending in the community.</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                     {polls.map(poll => (
                         <Card key={poll.id}>
                            <CardHeader>
                                <CardTitle className="font-headline text-lg">{poll.question}</CardTitle>
                                <CardDescription>
                                    Ends in {calculateDaysLeft(poll.endsAt)}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <WeeklyPoll poll={poll} />
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Issues by Category</CardTitle>
                            <CardDescription>Breakdown of issues across different categories.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <IssueCategoryChart issues={issues} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
