'use client';

import Image from "next/image";
import { format, formatDistanceToNow } from "date-fns";
import type { Issue } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, MapPin, CalendarClock, User, ChevronsRight } from "lucide-react";
import { useEffect, useState } from "react";

type IssueCardProps = {
    issue: Issue;
};

const statusColors = {
    Reported: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'In Progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
};

export function IssueCard({ issue }: IssueCardProps) {
    const [upvotes, setUpvotes] = useState(issue.upvotes);
    const [hasUpvoted, setHasUpvoted] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    const handleUpvote = () => {
        if (hasUpvoted) {
            setUpvotes(prev => prev - 1);
        } else {
            setUpvotes(prev => prev + 1);
        }
        setHasUpvoted(prev => !prev);
    };

    if (!isClient) {
        // Render a placeholder or null on the server
        return null;
    }

    return (
        <Card className="overflow-hidden transition-shadow hover:shadow-lg">
            <div className="grid md:grid-cols-3">
                <div className="md:col-span-1">
                    <div className="relative h-48 md:h-full w-full">
                        <Image
                            src={issue.imageUrl}
                            alt={issue.title}
                            fill
                            className="object-cover"
                            data-ai-hint={issue.imageHint}
                        />
                    </div>
                </div>
                <div className="md:col-span-2">
                    <CardHeader>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <Badge variant="secondary" className="mb-2">{issue.category}</Badge>
                                <CardTitle className="font-headline text-xl">{issue.title}</CardTitle>
                            </div>
                            <Badge className={statusColors[issue.status]}>{issue.status}</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground line-clamp-2">{issue.description}</p>
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span>{issue.location.name}</span>
                            </div>
                             <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-primary" />
                                <span>Reported by {issue.reportedByName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CalendarClock className="h-4 w-4 text-primary" />
                                <span>Govt. Deadline: {format(issue.governmentDeadline, 'dd MMM yyyy')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <time dateTime={issue.reportedAt.toISOString()} className="text-xs">
                                    {formatDistanceToNow(issue.reportedAt, { addSuffix: true })}
                                </time>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between">
                        <Button variant="ghost" className="text-primary hover:text-primary" onClick={handleUpvote}>
                            <ThumbsUp className={`mr-2 h-4 w-4 ${hasUpvoted ? 'fill-primary' : ''}`} /> {upvotes}
                        </Button>
                        <Button variant="link">
                            View Details <ChevronsRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </div>
            </div>
        </Card>
    );
}
