
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { submitIssue } from '@/lib/actions';
import { Loader2, MapPin, AlertTriangle, CheckCircle, Camera, Video, RefreshCw, Wand2, Mic, MicOff } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { analyzeIssueImage } from '@/ai/flows/analyze-issue-image-flow';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  category: z.string().min(1, 'Please select a category.'),
  location: z.string().min(1, 'Please provide a location.'),
  image: z.string().optional().nullable(),
});

type ReportIssueFormValues = z.infer<typeof formSchema>;

export function ReportIssueForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [serverFeedback, setServerFeedback] = useState<{ message: string | null; isDuplicate?: boolean; success?: boolean }>({ message: null });
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  const form = useForm<ReportIssueFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      location: '',
      image: '',
    },
  });

  const getCameraPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings to use this feature.',
      });
    }
  }, [toast]);

  useEffect(() => {
    getCameraPermission();

    // Setup speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        form.setValue('description', transcript);
        if (capturedImage) {
            handleAnalyze(capturedImage, transcript);
        }
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'no-speech') {
            toast({
                title: 'No Speech Detected',
                description: 'I didn\'t hear anything. Please try again.',
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Voice Error',
                description: `Could not process audio: ${event.error}. Please type manually.`
            });
        }
        setIsRecording(false);
      };
      
      recognitionRef.current.onend = () => {
        setIsRecording(false);
      }
    }

    return () => {
      // Stop camera stream when component unmounts
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [getCameraPermission, toast, form]);


  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUri);
        form.setValue('image', dataUri);
      }
    }
  };
  
  const handleAnalyze = async (image: string, description?: string) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeIssueImage({ 
        imageDataUri: image,
        // The description from voice input can be passed to the AI as well
        // to get a better analysis. This will be a new feature for the flow.
      });
      form.setValue('title', result.title);
      // If a voice description was provided, keep it. Otherwise use AI description.
      if (!description) {
        form.setValue('description', result.description);
      }
      form.setValue('category', result.category);
      toast({
        title: 'AI Analysis Complete',
        description: 'The form has been pre-filled. Please review and submit.',
      });
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Analysis Failed',
        description: 'Could not analyze the image. Please fill the form manually.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (!recognitionRef.current) {
        toast({
            variant: 'destructive',
            title: 'Voice Not Supported',
            description: 'Your browser does not support voice recognition.'
        });
        return;
      }
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          form.setValue('location', locationString, { shouldValidate: true });
          setIsLocating(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not get your location. Please enter it manually.',
          });
          setIsLocating(false);
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Location Error',
        description: 'Geolocation is not supported by this browser.',
      });
    }
  };

  async function onSubmit(data: ReportIssueFormValues) {
    setIsSubmitting(true);
    setServerFeedback({ message: null });

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as string);
      }
    });

    const result = await submitIssue(undefined, formData);

    if (result.success) {
      setServerFeedback({ message: result.message, success: true });
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } else if (result?.message) {
      setServerFeedback({ message: result.message, isDuplicate: result.isDuplicate, success: false });
    } else {
      setServerFeedback({ message: 'An unknown error occurred. Please try again.', success: false });
    }

    setIsSubmitting(false);
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Camera/Image View */}
        <div className="space-y-4">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted border">
                {capturedImage ? (
                    <Image src={capturedImage} alt="Captured issue" layout="fill" objectFit="cover" />
                ) : (
                    <>
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                        {hasCameraPermission === false && (
                             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                                <Video className="h-12 w-12 mb-4" />
                                <h3 className="text-lg font-semibold">Camera Access Required</h3>
                                <p className="text-center text-sm">Please allow camera access in your browser to report an issue.</p>
                                <Button onClick={getCameraPermission} variant="secondary" className="mt-4">
                                    Retry Camera Access
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </div>
            <div className="flex gap-2">
                {capturedImage ? (
                    <>
                        <Button onClick={() => setCapturedImage(null)} variant="outline" className="w-full">
                            <RefreshCw className="mr-2 h-4 w-4" /> Retake
                        </Button>
                        <Button onClick={() => handleAnalyze(capturedImage)} className="w-full" disabled={isAnalyzing}>
                            {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                            AI Analyze
                        </Button>
                    </>
                ) : (
                    <Button onClick={handleCapture} className="w-full" disabled={hasCameraPermission !== true}>
                        <Camera className="mr-2 h-4 w-4" /> Capture Photo
                    </Button>
                )}
            </div>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {serverFeedback.message && serverFeedback.success && (
              <Alert variant="success">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Issue Submitted</AlertTitle>
                <AlertDescription>{serverFeedback.message}</AlertDescription>
              </Alert>
            )}
            {serverFeedback.message && !serverFeedback.success && serverFeedback.isDuplicate && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Duplicate Issue Detected</AlertTitle>
                <AlertDescription>{serverFeedback.message}</AlertDescription>
              </Alert>
            )}
            {serverFeedback.message && !serverFeedback.success && !serverFeedback.isDuplicate && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Submission Error</AlertTitle>
                <AlertDescription>{serverFeedback.message}</AlertDescription>
              </Alert>
            )}
            
            <Separator />
            
            <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-muted-foreground">Review the details or use your voice.</p>
                <Button type="button" variant={isRecording ? "destructive" : "outline"} size="icon" onClick={handleToggleRecording}>
                    {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    <span className="sr-only">{isRecording ? "Stop Recording" : "Start Recording"}</span>
                </Button>
            </div>


            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Issue Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Large pothole on main street" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the issue or use your voice..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Roads">Roads</SelectItem>
                        <SelectItem value="Waste">Waste</SelectItem>
                        <SelectItem value="Water">Water</SelectItem>
                        <SelectItem value="Electricity">Electricity</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="Lat, Long" {...field} />
                      </FormControl>
                      <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isLocating}>
                        {isLocating ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Separator />
            
            <Button type="submit" className="w-full" disabled={isSubmitting || serverFeedback.success || !capturedImage}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Submit Issue
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}
