'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, BarChart3, Bot, BookCopy } from 'lucide-react';

export default function DashboardPage() {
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
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Ask Yukti</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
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
             <Button variant="outline" className="w-full">
              <BookCopy className="mr-2 h-4 w-4" />
              Learn More
            </Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="font-headline">My League</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Leaderboard
            </Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="font-headline">Daily Civic Fact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Over 100 million toilets were built under the Swachh Bharat Mission.</p>
          </CardContent>
        </Card>
      </div>
      
      <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Latest Issues</h2>
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Latest issues will be displayed here.</p>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
