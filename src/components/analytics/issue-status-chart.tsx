'use client';

import * as React from 'react';
import { TrendingUp } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { Issue } from '@/lib/types';

type IssueStatusChartProps = {
  issues: Issue[];
};

const chartConfig = {
  Reported: {
    label: 'Reported',
    color: 'hsl(var(--chart-1))',
  },
  'In Progress': {
    label: 'In Progress',
    color: 'hsl(var(--chart-2))',
  },
  Resolved: {
    label: 'Resolved',
    color: 'hsl(var(--chart-3))',
  },
};

export function IssueStatusChart({ issues }: IssueStatusChartProps) {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

  const data = React.useMemo(() => {
    const statusCounts = issues.reduce(
      (acc, issue) => {
        acc[issue.status] = (acc[issue.status] || 0) + 1;
        return acc;
      },
      {} as Record<Issue['status'], number>
    );

    return Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
    }));
  }, [issues]);

  if (!isClient) {
      return <div className="h-[250px] w-full animate-pulse rounded-lg bg-muted" />;
  }

  return (
    <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
                dataKey="status"
                type="category"
                tickLine={false}
                axisLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                width={80}
            />
            <Tooltip
                cursor={{ fill: 'hsl(var(--accent))' }}
                content={<ChartTooltipContent />}
            />
            <Bar dataKey="count" layout="vertical" radius={5}>
                {data.map((entry) => (
                <div key={entry.status} style={{ backgroundColor: chartConfig[entry.status as keyof typeof chartConfig].color }} />
                ))}
            </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
}
