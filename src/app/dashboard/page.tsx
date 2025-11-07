'use client';

import { IssueCategoryChart } from '@/components/analytics/issue-category-chart';
import { issues } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MonthlyTrendChart } from '@/components/analytics/monthly-trend-chart';

const monthlyTrends = issues.reduce((acc, issue) => {
  const month = new Date(issue.reportedAt).toLocaleString('default', { month: 'short' });
  const existing = acc.find(d => d.month === month);
  if (existing) {
    existing.issues++;
  } else {
    acc.push({ month, issues: 1 });
  }
  return acc;
}, [] as { month: string; issues: number }[]).sort((a,b) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months.indexOf(a.month) - months.indexOf(b.month);
});


export default function AnalyticsDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          A data-driven view of civic engagement and issue resolution across the community.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Monthly Issue Trends</CardTitle>
                    <CardDescription>Number of new issues reported each month.</CardDescription>
                </CardHeader>
                <CardContent>
                    <MonthlyTrendChart data={monthlyTrends} />
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Issues by Category</CardTitle>
                    <CardDescription>Breakdown of all reported issues by category.</CardDescription>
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
