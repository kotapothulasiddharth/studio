import Image from 'next/image';
import { notFound } from 'next/navigation';
import { issues } from '@/lib/data';
import { Issue } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MapPin, CalendarClock, User, ChevronsLeft } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

const statusColors: Record<Issue['status'], string> = {
    Reported: 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    'In Progress': 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    Resolved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};

export default function IssueDetailPage({ params }: { params: { id: string } }) {
  const issue = issues.find((issue) => issue.id === params.id);

  if (!issue) {
    notFound();
  }

  return (
    <div className="space-y-8">
        <div>
            <Button variant="ghost" asChild>
                <Link href="/issues">
                    <ChevronsLeft className="mr-2 h-4 w-4" />
                    Back to All Issues
                </Link>
            </Button>
        </div>
      <Card>
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <Badge variant="secondary" className="mb-2">{issue.category}</Badge>
                        <CardTitle className="font-headline text-3xl">{issue.title}</CardTitle>
                    </div>
                    <Badge variant="outline" className={statusColors[issue.status]}>{issue.status}</Badge>
                </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-96 w-full mb-6 rounded-lg overflow-hidden">
                <Image
                  src={issue.imageUrl}
                  alt={issue.title}
                  fill
                  className="object-cover"
                  data-ai-hint={issue.imageHint}
                />
              </div>
              <p className="text-foreground leading-relaxed">{issue.description}</p>
            </CardContent>
          </div>
          <div className="lg:col-span-2 bg-muted/30 rounded-r-lg p-6">
            <h3 className="font-headline text-xl mb-4 border-b pb-2">Details</h3>
            <div className="space-y-4 text-sm">
                 <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                        <p className="font-semibold">Location</p>
                        <p className="text-muted-foreground">{issue.location.name}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                        <p className="font-semibold">Reported by</p>
                        <p className="text-muted-foreground">{issue.reportedByName}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <CalendarClock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                        <p className="font-semibold">Reported On</p>
                        <p className="text-muted-foreground">
                            {format(issue.reportedAt, 'dd MMM yyyy, hh:mm a')}
                            <span className="ml-2 text-xs">({formatDistanceToNow(issue.reportedAt, { addSuffix: true })})</span>
                        </p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <CalendarClock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                        <p className="font-semibold">Government Deadline</p>
                        <p className="text-muted-foreground">{format(issue.governmentDeadline, 'dd MMM yyyy')}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <ThumbsUp className="h-5 w-5 text-primary mt-0.5" />
                     <div>
                        <p className="font-semibold">Upvotes</p>
                        <p className="text-muted-foreground">{issue.upvotes} community members upvoted this.</p>
                    </div>
                </div>
            </div>
            <Button className="w-full mt-8">
                <ThumbsUp className="mr-2 h-4 w-4" /> Upvote this Issue
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
