
'use client';

import { WeeklyPoll } from "@/components/polls/weekly-poll";
import { polls } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function PollsPage() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const calculateDaysLeft = (endsAt: Date) => {
        const days = Math.round((endsAt.getTime() - new Date().getTime()) / (1000 * 3600 * 24));
        return days > 0 ? `${days} days` : 'ended';
    }
    
    if (!isClient) {
        return (
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Community Polls</h1>
                    <p className="text-muted-foreground">Make your voice heard on important community matters.</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                    {polls.map(poll => (
                         <Card key={poll.id}>
                            <CardHeader>
                                <CardTitle className="font-headline text-lg">{poll.question}</CardTitle>
                                <CardDescription>
                                    ...
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <WeeklyPoll poll={poll} />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Community Polls</h1>
                <p className="text-muted-foreground">Make your voice heard on important community matters.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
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
        </div>
    );
}
