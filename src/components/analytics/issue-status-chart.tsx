'use client';

import * as React from 'react';
import { TrendingUp } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { Issue } from '@/lib/types';
import { Cell } from 'recharts';

type IssueStatusChartProps = {
  issues: Issue[];
};

const chartConfig = {
  count: {
    label: 'Issues',
  },
  Resolved: {
    label: 'Resolved',
    color: 'hsl(var(--chart-1))',
  },
  'In Progress': {
    label: 'In Progress',
    color: 'hsl(var(--chart-2))',
  },
  Reported: {
    label: 'Reported',
    color: 'hsl(var(--chart-3))',
  },
} as const;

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

    return (Object.keys(chartConfig) as Array<keyof typeof chartConfig>)
      .filter(key => key !== 'count')
      .map((status) => ({
        name: status,
        value: statusCounts[status] || 0,
        fill: chartConfig[status].color
      }));
  }, [issues]);

  if (!isClient) {
      return <div className="h-[250px] w-full animate-pulse rounded-lg bg-muted" />;
  }

  return (
    <div className="h-[250px] w-full">
        <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ left: 10, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                    dataKey="name"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                    width={80}
                />
                <ChartTooltip
                    cursor={{ fill: 'hsl(var(--accent))' }}
                    content={<ChartTooltipContent />}
                />
                <Bar dataKey="value" layout="vertical" radius={5}>
                    {data.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                    ))}
                </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  );
}
