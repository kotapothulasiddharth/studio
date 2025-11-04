'use client';

import * as React from 'react';
import type { Issue } from '@/lib/types';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Milestone, Trash2, Droplets, Zap, Shapes } from 'lucide-react';

type IssueCategoryChartProps = {
  issues: Issue[];
};

const categoryIcons: Record<Issue['category'], React.ReactNode> = {
    Roads: <Milestone className="h-5 w-5 text-blue-500" />,
    Waste: <Trash2 className="h-5 w-5 text-green-500" />,
    Water: <Droplets className="h-5 w-5 text-cyan-500" />,
    Electricity: <Zap className="h-5 w-5 text-yellow-500" />,
    Other: <Shapes className="h-5 w-5 text-gray-500" />,
};

const categoryColors = {
    Roads: 'bg-blue-500',
    Waste: 'bg-green-500',
    Water: 'bg-cyan-500',
    Electricity: 'bg-yellow-500',
    Other: 'bg-gray-500',
}

export function IssueCategoryChart({ issues }: IssueCategoryChartProps) {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    const { data, totalIssues } = React.useMemo(() => {
        const categoryCounts = issues.reduce(
        (acc, issue) => {
            acc[issue.category] = (acc[issue.category] || 0) + 1;
            return acc;
        },
        {} as Record<Issue['category'], number>
        );

        const total = issues.length;
        
        const chartData = Object.entries(categoryCounts).map(([name, value]) => ({
            name: name as Issue['category'],
            value,
            percentage: total > 0 ? (value / total) * 100 : 0,
        })).sort((a, b) => b.value - a.value);

        return { data: chartData, totalIssues: total };
    }, [issues]);

    if (!isClient) {
        return <div className="h-[250px] w-full animate-pulse rounded-lg bg-muted" />;
    }

    return (
        <div className="h-full w-full flex flex-col justify-center">
            <TooltipProvider>
                <ul className="space-y-4">
                    {data.map((item) => (
                        <li key={item.name}>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="flex items-center gap-4 cursor-default">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                                            {categoryIcons[item.name]}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex justify-between items-center">
                                                <p className="text-sm font-medium leading-none">{item.name}</p>
                                                <p className="text-sm font-semibold text-muted-foreground">{item.value}</p>
                                            </div>
                                            <Progress value={item.percentage} className={`h-2 [&>div]:${categoryColors[item.name]}`} />
                                        </div>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{item.value} issues ({item.percentage.toFixed(1)}%)</p>
                                </TooltipContent>
                            </Tooltip>
                        </li>
                    ))}
                </ul>
            </TooltipProvider>
        </div>
    );
}
