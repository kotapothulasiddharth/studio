'use client';

import * as React from 'react';
import { Pie, PieChart, Sector, ResponsiveContainer } from 'recharts';
import type { Issue } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

type IssueCategoryChartProps = {
  issues: Issue[];
};

const ActiveShape = (props: any) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 6}
        outerRadius={outerRadius + 10}
        fill={fill}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="hsl(var(--foreground))">{`Count ${value}`}</text>
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="hsl(var(--muted-foreground))">
        {`(Rate ${(percent * 100).toFixed(2)}%)`}
      </text>
    </g>
  );
};

export function IssueCategoryChart({ issues }: IssueCategoryChartProps) {
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    const onPieEnter = (_: any, index: number) => {
        setActiveIndex(index);
    };

    const data = React.useMemo(() => {
        const categoryCounts = issues.reduce(
        (acc, issue) => {
            acc[issue.category] = (acc[issue.category] || 0) + 1;
            return acc;
        },
        {} as Record<Issue['category'], number>
        );

        return Object.entries(categoryCounts).map(([name, value]) => ({
            name,
            value,
        }));
    }, [issues]);

    if (!isClient) {
        return <div className="h-[250px] w-full animate-pulse rounded-lg bg-muted" />;
    }

    const chartConfig = {
        value: {
            label: 'Issues',
        },
        ...data.reduce((acc, entry, index) => {
            acc[entry.name] = {
                label: entry.name,
                color: `hsl(var(--chart-${index + 1}))`
            }
            return acc;
        }, {} as any)
    };

  return (
    <div className="h-[250px] w-full">
        <ChartContainer config={chartConfig}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel />}
                    />
                    <Pie
                        activeIndex={activeIndex}
                        activeShape={ActiveShape}
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="var(--color-value)"
                        dataKey="value"
                        onMouseEnter={onPieEnter}
                    />
                </PieChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  );
}
