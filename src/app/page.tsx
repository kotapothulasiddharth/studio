import { IssueList } from '@/components/issues/issue-list';
import { WeeklyPoll } from '@/components/polls/weekly-poll';
import { issues, polls } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { IssueStatusChart } from '@/components/analytics/issue-status-chart';
import { IssueCategoryChart } from '@/components/analytics/issue-category-chart';

export default function DashboardPage() {
  const currentPoll = polls[0];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Overview of community issues and activities.</p>
        </div>
        <Button asChild>
          <Link href="/report">
            <PlusCircle />
            Report an Issue
          </Link>
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Issues by Status</CardTitle>
                <CardDescription>Current status of all reported issues.</CardDescription>
            </CardHeader>
            <CardContent>
                <IssueStatusChart issues={issues} />
            </CardContent>
        </Card>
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


      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Latest Issues</h2>
          <IssueList issues={issues.slice(0, 3)} />
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Weekly Poll</CardTitle>
                <CardDescription>Have your say on important community topics.</CardDescription>
              </CardHeader>
              <CardContent>
                <WeeklyPoll poll={currentPoll} />
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
