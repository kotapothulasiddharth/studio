
'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Camera, ChevronsLeft, Bot, Sparkles, Loader2, Video, AlertTriangle, Lightbulb, Play, Pause, CameraOff, Brain, Volume2, BarChart, Users, TrendingUp } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { format } from 'date-fns';
import { summarizeCaseStudy } from '@/ai/flows/summarize-case-study-flow';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import { CaseStudyComments } from './case-study-comments';
import { MonthlyTrendChart } from '../analytics/monthly-trend-chart';


interface CaseStudyDetailProps {
  study: CaseStudy;
  onBack: () => void;
}

export function CaseStudyDetail({ study, onBack }: CaseStudyDetailProps) {
  const [yuktiSummary, setYuktiSummary] = useState('');
  const [yuktiLoading, setYuktiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Cleanup speechSynthesis on component unmount
    return () => {
      if (window.speechSynthesis?.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleGenerateSummary = async () => {
    if (!study) return;
    setYuktiLoading(true);
    setYuktiSummary('');
    setError(null);

    try {
       const prompt = `
        Summarise this civic case study clearly and analytically.
        Title: ${study.case_title}
        Category: ${study.category}
        Description: ${study.case_description}
        Reported by: ${study.contributors.join(', ')}
        Date: ${format(new Date(study.created_at), 'dd MMM, yyyy')}
        Status: ${study.status}
      `;

      const result = await summarizeCaseStudy({ prompt });
      setYuktiSummary(result.summary || 'No summary could be generated.');
    } catch (err) {
      console.error("Error generating summary:", err);
      setError("Failed to generate summary. Please try again later.");
    } finally {
      setYuktiLoading(false);
    }
  };
  
  const handleSpeak = () => {
    if (!yuktiSummary || !window.speechSynthesis) return;

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        return;
    }

    const utter = new SpeechSynthesisUtterance(yuktiSummary);
    utter.lang = "en-IN";
    utter.rate = 1.0;
    utter.onstart = () => setIsPlaying(true);
    utter.onend = () => setIsPlaying(false);
    utter.onerror = (event) => {
        if (event.error !== 'interrupted') {
          console.error("Speech synthesis error:", event.error);
        }
        setIsPlaying(false);
    };
    
    // Check if voices are loaded
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
        const indianVoice = voices.find(v => v.lang === 'en-IN');
        if (indianVoice) utter.voice = indianVoice;
        window.speechSynthesis.speak(utter);
    } else {
        // Wait for voices to load
        window.speechSynthesis.onvoiceschanged = () => {
            const updatedVoices = window.speechSynthesis.getVoices();
            const indianVoice = updatedVoices.find(v => v.lang === 'en-IN');
            if (indianVoice) utter.voice = indianVoice;
            window.speechSynthesis.speak(utter);
        };
    }
  };


  return (
    <ScrollArea className="h-screen bg-background text-foreground">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <Button variant="ghost" onClick={onBack} className="mb-4">
              <ChevronsLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
          </Button>
        </div>

        <header className="space-y-2">
          <h1 className="text-3xl font-headline font-bold text-primary">{study.case_title}</h1>
          <p className="text-sm text-muted-foreground">
            Reported by: ${study.contributors.slice(0,2).join(', ')} | Date: ${format(new Date(study.created_at), 'dd MMM, yyyy')}
          </p>
        </header>
        <Separator />

        <div className="grid lg:grid-cols-3 gap-8">
            <div className='lg:col-span-2 space-y-6'>
                {/* Description Section */}
                <div>
                    <h3 className="text-xl font-semibold text-secondary-foreground mb-2">Problem Details</h3>
                    <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{study.case_description}</p>
                    <div className="mt-4">
                        <Badge variant="secondary">{study.category}</Badge>
                    </div>
                </div>
                
                {/* Media: Image Carousel */}
                <div>
                    <h3 className="text-xl font-semibold text-secondary-foreground mb-2">Image Gallery</h3>
                    {study.images && study.images.length > 0 && study.images[0].case_image_url ? (
                        <Carousel className="w-full max-w-full">
                            <CarouselContent>
                                {study.images.map((image, index) => (
                                    <CarouselItem key={index}>
                                        <div className="relative aspect-video w-full rounded-lg overflow-hidden border bg-muted">
                                        {image.case_image_url ? (
                                            <Image src={image.case_image_url} alt={`${study.case_title} - Image ${index + 1}`} fill className="object-cover" data-ai-hint={image.hint} />
                                        ) : (
                                            <div className="flex items-center justify-center h-full">
                                                <CameraOff className="h-12 w-12 text-muted-foreground" />
                                            </div>
                                        )}
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="translate-x-1/2 sm:translate-x-0" />
                            <CarouselNext className="-translate-x-1/2 sm:translate-x-0" />
                        </Carousel>
                    ) : (
                        <div className="w-full h-[200px] flex items-center justify-center border border-dashed rounded-xl text-muted-foreground bg-muted/50">
                           <CameraOff className="mr-2 h-5 w-5" /> No images available
                        </div>
                    )}
                </div>

                 {/* YUKTI Analysis Section */}
                <div className="bg-muted/50 p-4 rounded-xl border">
                    <h3 className="text-xl font-semibold text-primary mb-2 flex items-center gap-2">
                    <Brain className="w-5 h-5" /> YUKTI Analysis
                    </h3>

                    {!yuktiSummary && !yuktiLoading && (
                    <Button
                        onClick={handleGenerateSummary}
                        className="bg-primary/90 hover:bg-primary text-primary-foreground"
                    >
                        <Brain className="w-4 h-4 mr-2" /> Analyse with YUKTI
                    </Button>
                    )}

                    {yuktiLoading && (
                    <p className="text-muted-foreground flex items-center gap-2">
                        <Loader2 className="animate-spin" /> YUKTI is analysing the case...
                    </p>
                    )}

                    {yuktiSummary && (
                    <div className="mt-3">
                        <p className="text-foreground whitespace-pre-line" dangerouslySetInnerHTML={{ __html: yuktiSummary.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
                        <Button
                            onClick={handleSpeak}
                            variant="outline"
                            className="mt-3"
                        >
                            {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Volume2 className="mr-2 h-4 w-4" />}
                            {isPlaying ? 'Stop' : 'Read Aloud'}
                        </Button>
                    </div>
                    )}
                    {error && <p className="text-destructive mt-2">{error}</p>}
                </div>
            </div>
            
            <div className='lg:col-span-1 space-y-6'>
                <Card>
                    <CardHeader>
                         <CardTitle className="text-lg font-semibold flex items-center gap-2">
                            <TrendingUp /> Analytics & Impact
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <h4 className="text-md font-medium mb-2">Monthly Issue Trends</h4>
                        <MonthlyTrendChart data={study.analytics.monthly_trends} />
                        <Separator className="my-4" />
                        <div className="space-y-3">
                             <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2"><BarChart /> Total Issues Raised</span>
                                <span className="font-bold">{study.issues_raised_total.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2"><Users /> Total Contributors</span>
                                <span className="font-bold">{study.contributors.length}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2"><Bot /> AI Summary Views</span>
                                <span className="font-bold">{study.analytics.likes.toLocaleString()}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>

        {/* Comments Section */}
        <CaseStudyComments caseStudyId={study.id} />
      </div>
    </ScrollArea>
  );
}
