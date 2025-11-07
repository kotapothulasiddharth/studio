'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Bot, BookCopy } from 'lucide-react';
import { IssueStatusChart } from '@/components/analytics/issue-status-chart';
import { issues } from '@/lib/data';
import { useYuktiBot } from '@/context/yukti-bot-context';
import { IssueList } from '@/components/issues/issue-list';


export default function DashboardPage() {
  const { setYuktiOpen } = useYuktiBot();
  const latestIssues = [...issues].sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime()).slice(0, 3);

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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Issue Status Overview</CardTitle>
            <CardDescription>A real-time look at the status of all reported issues.</CardDescription>
          </CardHeader>
          <CardContent>
            <IssueStatusChart issues={issues} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Ask Yukti</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Get AI-powered insights on civic data and trends.</p>
            <Button variant="outline" className="w-full" onClick={() => setYuktiOpen(true)}>
              <Bot className="mr-2 h-4 w-4" />
              Get Insights
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">View Case Studies</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Explore in-depth analyses of resolved issues.</p>
             <Button variant="outline" className="w-full" asChild>
                <Link href="/case-studies">
                    <BookCopy className="mr-2 h-4 w-4" />
                    Learn More
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Latest Issues</h2>
          <IssueList issues={latestIssues} />
      </div>
    </div>
  );
}
