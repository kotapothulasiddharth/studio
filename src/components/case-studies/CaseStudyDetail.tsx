'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Camera, ChevronsLeft, Bot, Sparkles, Loader2, Video, AlertTriangle, Lightbulb, Play, Pause } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { format } from 'date-fns';
import { summarizeCaseStudy, type SummarizeCaseStudyOutput } from '@/ai/flows/summarize-case-study-flow';
import { textToSpeech } from '@/ai/flows/text-to-speech-flow';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import { CaseStudyComments } from './case-study-comments';

const statusColors: Record<CaseStudy['status'], string> = {
    Pending: 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    'Under Review': 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    Solved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};

const impactColors: Record<NonNullable<SummarizeCaseStudyOutput['impactLevel']>, string> = {
  High: 'border-red-500/50 text-red-500 bg-red-500/10',
  Moderate: 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10',
  Low: 'border-green-500/50 text-green-500 bg-green-500/10',
};

type YuktiState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  analysis?: SummarizeCaseStudyOutput;
  errorMessage?: string;
}

type AudioState = {
    status: 'idle' | 'loading' | 'success' | 'error';
    audioDataUri?: string;
    isPlaying: boolean;
}

interface CaseStudyDetailProps {
  study: CaseStudy;
  onBack: () => void;
}

export function CaseStudyDetail({ study, onBack }: CaseStudyDetailProps) {
  const [yuktiState, setYuktiState] = useState<YuktiState>({ status: 'idle' });
  const [audioState, setAudioState] = useState<AudioState>({ status: 'idle', isPlaying: false });
  const audioRef = useRef<HTMLAudioElement>(null);


  const handleGenerateSummary = async () => {
    if (!study) return;
    setYuktiState({ status: 'loading' });
    try {
      const imageHints = study.images.map(img => img.hint);
      const result = await summarizeCaseStudy({
        title: study.title,
        description: study.description,
        category: study.category,
        status: study.status,
        imageHints: imageHints
      });
      setYuktiState({
        status: 'success',
        analysis: result,
      });
    } catch (error) {
      console.error("Error generating summary:", error);
      setYuktiState({ status: 'error', errorMessage: "Sorry, I couldn't generate a summary right now." });
    }
  };

  const handleReadAloud = async () => {
    if (audioState.status === 'success' && audioState.audioDataUri) {
        // If audio is already loaded, just play/pause
        if (audioRef.current) {
            if (audioState.isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
        }
        return;
    }
    
    if (!yuktiState.analysis?.summary) return;
    setAudioState({ status: 'loading', isPlaying: false });

    try {
        const result = await textToSpeech(yuktiState.analysis.summary);
        setAudioState(prev => ({ ...prev, status: 'success', audioDataUri: result.audio }));
    } catch (error) {
        console.error("Error generating speech:", error);
        setAudioState(prev => ({...prev, status: 'error'}));
    }
  }

  useEffect(() => {
    if (audioState.status === 'success' && audioState.audioDataUri && audioRef.current) {
        audioRef.current.play();
    }
  }, [audioState.status, audioState.audioDataUri]);

  return (
    <ScrollArea className="h-screen">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <Button variant="ghost" onClick={onBack}>
              <ChevronsLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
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

        {/* Media: Videos */}
        {study.videos && study.videos.length > 0 && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2 text-lg"><Video /> Videos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {study.videos.map((videoUrl, index) => (
                        <div key={index} className="aspect-video w-full">
                            <iframe 
                                src={videoUrl} 
                                title={`Case Study Video ${index + 1}`}
                                className="w-full h-full rounded-lg border"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen>
                            </iframe>
                        </div>
                    ))}
                </CardContent>
            </Card>
        )}

        {/* AI Summary Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle className="font-headline text-lg flex items-center gap-2">
                  <Bot /> YUKTI's Analysis
                </CardTitle>
                <div className="flex items-center gap-2">
                    {yuktiState.status === 'success' && (
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={handleReadAloud}
                            disabled={audioState.status === 'loading'}
                        >
                            {audioState.status === 'loading' ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                audioState.isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />
                            )}
                            Read Aloud
                        </Button>
                    )}
                    <Button size="sm" onClick={handleGenerateSummary} disabled={yuktiState.status === 'loading'}>
                        {yuktiState.status === 'loading' ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Analyse with YUKTI
                    </Button>
                </div>
            </div>
          </CardHeader>
          {yuktiState.status !== 'idle' && (
             <CardContent>
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground mt-1">
                    <AvatarFallback>
                      <Bot className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg p-3 text-sm w-full bg-muted">
                     {yuktiState.status === 'loading' && (
                       <div className="space-y-2">
                        <p className="text-muted-foreground italic">YUKTI is analyzing this case...</p>
                         <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse"></span>
                        </div>
                       </div>
                     )}
                     {yuktiState.status === 'error' && (
                       <p className="text-destructive">{yuktiState.errorMessage}</p>
                     )}
                     {yuktiState.status === 'success' && yuktiState.analysis && (
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold flex items-center gap-2 mb-2">📝 Summary</h4>
                          <p className="whitespace-pre-line text-muted-foreground">{yuktiState.analysis.summary}</p>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><AlertTriangle /> Impact</h4>
                            <Badge variant="outline" className={cn(impactColors[yuktiState.analysis.impactLevel!])}>
                              {yuktiState.analysis.impactLevel} community impact
                            </Badge>
                          </div>
                          <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><Lightbulb /> Suggestion</h4>
                            <p className="text-muted-foreground">{yuktiState.analysis.recommendation}</p>
                          </div>
                        </div>
                      </div>
                     )}
                  </div>
                </div>
             </CardContent>
          )}
        </Card>

        {/* Comments Section */}
        <CaseStudyComments caseStudyId={study.case_id} />
      </div>

       {audioState.audioDataUri && (
        <audio 
            ref={audioRef} 
            src={audioState.audioDataUri} 
            onPlay={() => setAudioState(prev => ({...prev, isPlaying: true}))}
            onPause={() => setAudioState(prev => ({...prev, isPlaying: false}))}
            onEnded={() => setAudioState(prev => ({...prev, isPlaying: false}))}
            className="hidden"
        />
       )}
    </ScrollArea>
  );
}
