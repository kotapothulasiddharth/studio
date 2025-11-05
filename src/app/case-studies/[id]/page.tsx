'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Camera, ChevronsLeft, Bot, Sparkles, Loader2 } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { format } from 'date-fns';
import { summarizeCaseStudy } from '@/ai/flows/summarize-case-study-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { CaseStudyComments } from '@/components/case-studies/case-study-comments';
import { Separator } from '@/components/ui/separator';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

const statusColors: Record<CaseStudy['status'], string> = {
    Pending: 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    'Under Review': 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    Solved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};

type YuktiSummary = {
  state: 'idle' | 'loading' | 'streaming' | 'success' | 'error';
  message: string;
}

export default function CaseStudyDetailPage() {
  const firestore = useFirestore();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const [yuktiSummary, setYuktiSummary] = useState<YuktiSummary>({ state: 'idle', message: '' });

  const caseStudyRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'case-studies', id);
  }, [firestore, id]);

  const { data: study, isLoading } = useDoc<CaseStudy>(caseStudyRef);

  const handleGenerateSummary = async () => {
    if (!study) return;
    setYuktiSummary({ state: 'loading', message: "I'll summarise it for you..." });
    try {
      const result = await summarizeCaseStudy({
        title: study.title,
        description: study.description,
        // Pass image URLs if the flow can handle them. For now, we pass hints.
        images: study.images.map(img => img.hint).join(', '),
      });
      setYuktiSummary({ state: 'success', message: result.summary });
    } catch (error) {
      console.error("Error generating summary:", error);
      setYuktiSummary({ state: 'error', message: "Sorry, I couldn't generate a summary right now." });
    }
  };

  if (isLoading) {
    return <CaseStudyDetailSkeleton />;
  }

  if (!study) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Button variant="ghost" asChild>
            <Link href="/case-studies">
                <ChevronsLeft className="mr-2 h-4 w-4" />
                Back to Case Studies
            </Link>
        </Button>
      </div>

      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-mono text-muted-foreground">Case ID: {study.case_id}</p>
          <Badge variant="outline" className={statusColors[study.status]}>{study.status}</Badge>
        </div>
        <h1 className="text-3xl font-headline font-bold">{study.title}</h1>
        <p className="text-muted-foreground">
          Reported by: {study.contributors.slice(0,2).join(', ')} | Date: {format(new Date(study.created_at), 'dd MMM, yyyy')}
        </p>
      </header>
      <Separator />

      {/* Description Section */}
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-xl">Problem Details</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="leading-relaxed whitespace-pre-line">{study.description}</p>
            <div className="mt-4">
              <Badge variant="secondary">{study.category}</Badge>
            </div>
        </CardContent>
      </Card>
      
       {/* Media: Image Carousel */}
      {study.images && study.images.length > 0 && (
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
                      <CarouselPrevious className="translate-x-1/2 sm:translate-x-0" />
                      <CarouselNext className="-translate-x-1/2 sm:translate-x-0" />
                  </Carousel>
              </CardContent>
          </Card>
      )}


      {/* AI Summary Section */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg flex items-center justify-between">
            <span className="flex items-center gap-2"><Bot /> YUKTI Summary</span>
            <Button size="sm" onClick={handleGenerateSummary} disabled={yuktiSummary.state === 'loading'}>
              {yuktiSummary.state === 'loading' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Summarise with YUKTI
            </Button>
          </CardTitle>
        </CardHeader>
        {yuktiSummary.state !== 'idle' && (
           <CardContent>
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 bg-primary text-primary-foreground mt-1">
                  <AvatarFallback>
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-lg p-3 text-sm max-w-[85%] bg-muted text-muted-foreground">
                   {yuktiSummary.state === 'loading' ? (
                     <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse"></span>
                    </div>
                   ) : (
                    <p className="whitespace-pre-line">{yuktiSummary.message}</p>
                   )}
                </div>
              </div>
           </CardContent>
        )}
      </Card>
      
      {/* Comments Section */}
      <CaseStudyComments caseStudyId={study.case_id} />
    </div>
  );
}

function CaseStudyDetailSkeleton() {
  return (
    <div className="space-y-6">
       <div>
        <Skeleton className="h-8 w-48" />
      </div>
       <header className="space-y-2">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
      </header>
       <Separator />
       <Card>
        <CardHeader><Skeleton className="h-7 w-48" /></CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </CardContent>
      </Card>
       <Card>
        <CardHeader><Skeleton className="h-7 w-48" /></CardHeader>
        <CardContent>
          <Skeleton className="aspect-video w-full" />
        </CardContent>
      </Card>
       <Card>
        <CardHeader><Skeleton className="h-9 w-full" /></CardHeader>
      </Card>
    </div>
  )
}
