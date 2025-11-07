
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart, Users, UploadCloud, ChevronsRight, CameraOff } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';
import { useCollection } from '@/firebase';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { seedCaseStudies } from '@/lib/seed-database';
import { useToast } from '@/hooks/use-toast';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { CaseStudyDetail } from '@/components/case-studies/CaseStudyDetail';

const statusColors: Record<CaseStudy['status'], string> = {
    Pending: 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20',
    'Under Review': 'border-blue-500/50 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20',
    Solved: 'border-green-500/50 text-green-500 bg-green-500/10 hover:bg-green-500/20',
};


export default function CaseStudiesPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const caseStudiesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'case-studies');
  }, [firestore]);

  const { data: caseStudies, isLoading } = useCollection<CaseStudy>(caseStudiesQuery);

  const handleSeed = async () => {
    if (!firestore) {
      toast({
        title: 'Error',
        description: 'Firestore is not available.',
        variant: 'destructive',
      });
      return;
    }
    setIsSeeding(true);
    try {
      await seedCaseStudies(firestore);
      toast({
        title: 'Success!',
        description: 'Case studies have been added to your database.',
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error Seeding Database',
        description: 'Could not add case studies. Check the console for details.',
        variant: 'destructive',
      });
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Case Studies</h1>
        <p className="text-muted-foreground">In-depth analysis of key civic issues and their impact.</p>
      </div>

      {caseStudies && caseStudies.length === 0 && !isLoading && (
         <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm py-12 text-center">
            <h3 className="text-2xl font-bold tracking-tight">No Case Studies Found</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-4">
              Your database is currently empty. Click the button below to populate it with sample case studies.
            </p>
            <Button onClick={handleSeed} disabled={isSeeding}>
              <UploadCloud className="mr-2 h-4 w-4" />
              {isSeeding ? 'Seeding...' : 'Seed Case Studies'}
            </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8">
        {isLoading && [...Array(3)].map((_, i) => <CaseStudyCardSkeleton key={i} />)}
        {caseStudies?.map((study) => (
          <Card key={study.case_id} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50 group cursor-pointer" onClick={() => setSelectedStudy(study)}>
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="relative h-48 md:h-full w-full bg-muted">
                  {study.images && study.images.length > 0 && study.images[0].case_image_url ? (
                    <Image
                      src={study.images[0].case_image_url}
                      alt={study.case_title}
                      fill
                      className="object-cover"
                      data-ai-hint={study.images[0].hint}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                        <CameraOff className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </div>
              <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between">
                <CardHeader>
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="mb-2 w-fit">{study.category}</Badge>
                      <Badge variant="outline" className={statusColors[study.status]}>{study.status}</Badge>
                    </div>
                    <CardTitle className="font-headline text-xl mb-1">{study.case_title}</CardTitle>
                    <CardDescription>{study.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{study.problem_summary}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                              <BarChart className="h-4 w-4 text-primary" />
                              <span>{study.issues_raised_total.toLocaleString()} issues</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-primary" />
                              <span>{study.contributors.length} contributors</span>
                          </div>
                      </div>
                      <div className="flex items-center text-primary font-semibold group-hover:underline">
                        Show Details Screen <ChevronsRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                      </div>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Sheet open={!!selectedStudy} onOpenChange={(isOpen) => !isOpen && setSelectedStudy(null)}>
        <SheetContent className="w-full sm:max-w-2xl lg:max-w-3xl p-0">
          {selectedStudy && (
            <>
              <SheetHeader className="p-6">
                <SheetTitle className="sr-only">{selectedStudy.case_title}</SheetTitle>
                <SheetDescription className="sr-only">Details for case study {selectedStudy.case_id}</SheetDescription>
              </SheetHeader>
              <CaseStudyDetail study={selectedStudy} onBack={() => setSelectedStudy(null)} />
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}


function CaseStudyCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3">
          <Skeleton className="h-48 md:h-full w-full" />
        </div>
        <div className="md:col-span-8 lg:col-span-9 flex flex-col">
          <CardHeader>
            <Skeleton className="h-5 w-24 mb-2" />
            <Skeleton className="h-7 w-3/4 mb-1" />
            <Skeleton className="h-5 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6 mt-2" />
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-28" />
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  );
}

    