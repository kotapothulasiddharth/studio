'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, FileText, LineChart, ExternalLink, MessageCircle, ThumbsUp, Film, Camera } from 'lucide-react';
import { MonthlyTrendChart } from '@/components/analytics/monthly-trend-chart';
import type { CaseStudy } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ScrollArea } from '../ui/scroll-area';

interface CaseStudyDetailProps {
    study: CaseStudy;
}

export function CaseStudyDetail({ study }: CaseStudyDetailProps) {
  const hasMultipleImages = study.images.length > 1;

  return (
    <ScrollArea className="h-[calc(100vh-8rem)] pr-6">
        <div className="space-y-8 py-6">
            {/* Top Section */}
            <Card className="overflow-hidden">
                <div className="relative h-64 md:h-80 w-full">
                <Image
                    src={study.images[0].url}
                    alt={study.title}
                    fill
                    className="object-cover"
                    data-ai-hint={study.images[0].hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
                {study.impact_statistics.map((stat) => (
                    <div key={stat.label} className="bg-card p-4 text-center">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
                </div>
            </Card>
            
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-3 space-y-8">
                {/* Middle Section */}
                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline">Problem Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <p className="text-muted-foreground italic">{study.problem_summary}</p>
                    <p className="leading-relaxed whitespace-pre-line">{study.description}</p>
                    </CardContent>
                </Card>

                {hasMultipleImages && (
                    <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><Camera /> Image Gallery</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Carousel className="w-full max-w-full">
                            <CarouselContent>
                                {study.images.map((image, index) => (
                                    <CarouselItem key={index}>
                                        <div className="relative aspect-video w-full rounded-lg overflow-hidden">
                                            <Image src={image.url} alt={`${study.title} - Image ${index + 1}`} fill className="object-cover" data-ai-hint={image.hint} />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2" />
                            <CarouselNext className="right-2" />
                        </Carousel>
                    </CardContent>
                    </Card>
                )}

                {study.videos && study.videos.length > 0 && (
                    <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><Film /> Videos</CardTitle>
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

                {study.analytics && (
                    <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><LineChart /> Monthly Issue Trends</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <MonthlyTrendChart data={study.analytics.monthly_trends} />
                    </CardContent>
                    </Card>
                )}
                
                {/* Bottom Section */}
                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline">Solutions & Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <p className="leading-relaxed whitespace-pre-line">{study.solutions_taken}</p>
                    </CardContent>
                </Card>
                </div>
                
                <div className="lg:col-span-3 space-y-8">
                {study.analytics && (
                    <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Engagement</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-around text-center">
                        <div className="space-y-1">
                            <ThumbsUp className="h-6 w-6 text-primary mx-auto" />
                            <p className="text-2xl font-bold">{study.analytics.likes.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">Likes</p>
                        </div>
                        <div className="space-y-1">
                            <MessageCircle className="h-6 w-6 text-primary mx-auto" />
                            <p className="text-2xl font-bold">{study.analytics.comments_count.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">Comments</p>
                        </div>
                    </CardContent>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Users /> Contributors</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <ul className="space-y-2 text-sm">
                        {study.contributors.map((contributor, i) => (
                        <li key={i} className="flex items-center gap-2">
                            <span className="bg-primary/10 text-primary rounded-full h-6 w-6 flex items-center justify-center font-bold text-xs">{contributor.charAt(0)}</span>
                            <span>{contributor}</span>
                        </li>
                        ))}
                    </ul>
                    </CardContent>
                </Card>
                
                {study.source_links && study.source_links.length > 0 && (
                    <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><FileText /> References</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm">
                        {study.source_links.map((link, i) => (
                            <li key={i}>
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                                {link.title} <ExternalLink className="h-4 w-4" />
                            </a>
                            </li>
                        ))}
                        </ul>
                    </CardContent>
                    </Card>
                )}
                </div>
            </div>
        </div>
    </ScrollArea>
  );
}
