'use client';

import Image from "next/image";
import { format, formatDistanceToNow } from "date-fns";
import type { Issue } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, MapPin, CalendarClock, User, ChevronsRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

type IssueCardProps = {
    issue: Issue;
};

const statusColors: Record<Issue['status'], string> = {
    Reported: 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    'In Progress': 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    Resolved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};

export function IssueCard({ issue }: IssueCardProps) {
    const [upvotes, setUpvotes] = useState(issue.upvotes);
    const [hasUpvoted, setHasUpvoted] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    const handleUpvote = (e: React.MouseEvent) => {
        e.preventDefault();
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
        <Card className="overflow-hidden transition-shadow hover:shadow-lg bg-card">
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
                <div className="md:col-span-2 flex flex-col">
                    <CardHeader>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <Badge variant="secondary" className="mb-2">{issue.category}</Badge>
                                <CardTitle className="font-headline text-xl">{issue.title}</CardTitle>
                            </div>
                            <Badge variant="outline" className={statusColors[issue.status]}>{issue.status}</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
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
                    <CardFooter className="flex items-center justify-between mt-auto">
                        <Button variant="ghost" className="text-primary hover:text-primary" onClick={handleUpvote}>
                            <ThumbsUp className={`mr-2 h-4 w-4 ${hasUpvoted ? 'fill-primary' : ''}`} /> {upvotes}
                        </Button>
                        <Button variant="link" asChild>
                            <Link href={`/issues/${issue.id}`}>
                                View Details <ChevronsRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardFooter>
                </div>
            </div>
        </Card>
    );
}
