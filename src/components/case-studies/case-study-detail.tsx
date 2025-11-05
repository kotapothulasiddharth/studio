'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, FileText, LineChart, ExternalLink, MessageCircle, ThumbsUp, Film, Camera, ChevronsLeft, Bot, Sparkles } from 'lucide-react';
import { MonthlyTrendChart } from '@/components/analytics/monthly-trend-chart';
import type { CaseStudy } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ScrollArea } from '../ui/scroll-area';
import { Button } from '../ui/button';
import { format } from 'date-fns';
import { summarizeCaseStudy } from '@/ai/flows/summarize-case-study-flow';
import { Skeleton } from '../ui/skeleton';
import { CaseStudyComments } from './case-study-comments';
import { Separator } from '../ui/separator';

interface CaseStudyDetailProps {
    study: CaseStudy;
    onClose: () => void;
}

const statusColors: Record<CaseStudy['status'], string> = {
    Pending: 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    'Under Review': 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    Solved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};


export function CaseStudyDetail({ study, onClose }: CaseStudyDetailProps) {
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);

  useEffect(() => {
    async function generateSummary() {
      if (!study) return;
      setIsSummaryLoading(true);
      try {
        const result = await summarizeCaseStudy({
          title: study.title,
          description: study.description,
        });
        setSummary(result.summary);
      } catch (error) {
        console.error("Error generating summary:", error);
        setSummary("Could not generate summary at this time.");
      } finally {
        setIsSummaryLoading(false);
      }
    }
    generateSummary();
  }, [study]);
  
  return (
    <ScrollArea className="h-screen pb-16">
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm -mx-6 -mt-6 px-6 py-4 border-b z-10">
                <Button variant="ghost" onClick={onClose}>
                    <ChevronsLeft className="mr-2 h-4 w-4" />
                    Back to Case Studies
                </Button>
                <div className="text-xs text-muted-foreground font-mono">
                    Case ID: {study.case_id}
                </div>
            </div>

            {/* Title */}
            <div>
                <h1 className="text-2xl font-headline font-bold">{study.title}</h1>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <Badge variant="outline" className={statusColors[study.status]}>{study.status}</Badge>
                    <span>Reported: {format(new Date(study.created_at), 'dd MMM, yyyy')}</span>
                </div>
            </div>
            <Separator />

            {/* AI Summary */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center gap-2">
                        <Bot /> YUKTI AI Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {isSummaryLoading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    ) : (
                        <blockquote className="border-l-2 border-primary pl-4 italic text-muted-foreground">
                           {summary}
                        </blockquote>
                    )}
                </CardContent>
            </Card>

            {/* Description Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Problem Details</CardTitle>
                </CardHeader>
                <CardContent>
                     <p className="leading-relaxed whitespace-pre-line">{study.description}</p>
                     <div className="mt-4">
                        <Badge variant="secondary">{study.category}</Badge>
                     </div>
                </CardContent>
            </Card>

            {/* Media: Image Carousel */}
            {study.images.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2 text-lg"><Camera /> Image Gallery</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Carousel className="w-full max-w-full">
                            <CarouselContent>
                                {study.images.map((image, index) => (
                                    <CarouselItem key={index}>
                                        <div className="relative aspect-video w-full rounded-lg overflow-hidden border">
                                            <Image src={image.url} alt={`${study.title} - Image ${index + 1}`} fill className="object-cover" data-ai-hint={image.hint} />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="-left-2" />
                            <CarouselNext className="-right-2" />
                        </Carousel>
                    </CardContent>
                </Card>
            )}

            {/* Media: Videos */}
            {study.videos && study.videos.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2 text-lg"><Film /> Videos</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {study.videos.map((videoUrl, index) => (
                        <div key={index} className="aspect-video">
                            <iframe
                                className="w-full h-full rounded-lg"
                                src={videoUrl.replace("watch?v=", "embed/")}
                                title={`YouTube video player for ${study.title}`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        ))}
                    </CardContent>
                </Card>
            )}
            
            {/* Comments Section */}
            <CaseStudyComments caseStudyId={study.case_id} />
        </div>
    </ScrollArea>
  );
}
