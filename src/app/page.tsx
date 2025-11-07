'use client';

import { IssueList } from '@/components/issues/issue-list';
import { issues } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { IssueStatusChart } from '@/components/analytics/issue-status-chart';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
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

      <div className="grid gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Issues by Status</CardTitle>
                <CardDescription>Current status of all reported issues.</CardDescription>
            </CardHeader>
            <CardContent>
                <IssueStatusChart issues={issues} />
            </CardContent>
        </Card>
      </div>
      
      <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Latest Issues</h2>
          <IssueList issues={issues.slice(0, 5)} />
      </div>

    </div>
  );
}
