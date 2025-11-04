'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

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
import { Loader2, MapPin, AlertTriangle, Upload, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  category: z.string().min(1, 'Please select a category.'),
  otherCategory: z.string().optional(),
  location: z.string().min(1, 'Please provide a location.'),
  image: z.string().optional(),
}).refine(data => {
    if (data.category === 'Other') {
        return data.otherCategory && data.otherCategory.length > 0;
    }
    return true;
}, {
    message: 'Please specify the category.',
    path: ['otherCategory'],
});

type ReportIssueFormValues = z.infer<typeof formSchema>;

export function ReportIssueForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [serverFeedback, setServerFeedback] = useState<{message: string | null, isDuplicate?: boolean, success?: boolean}>({ message: null });

  const form = useForm<ReportIssueFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      otherCategory: '',
      location: '',
      image: '',
    },
  });

  const watchedCategory = form.watch('category');

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude}, ${longitude}`;
          form.setValue('location', locationString, { shouldValidate: true });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not get your location. Please enter it manually.",
          });
          setIsLocating(false);
        }
      );
    } else {
       toast({
            variant: "destructive",
            title: "Location Error",
            description: "Geolocation is not supported by this browser.",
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
        setServerFeedback({ message: "An unknown error occurred. Please try again.", success: false})
    }

    setIsSubmitting(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Large pothole on main street" {...field} />
              </FormControl>
              <FormDescription>A short, descriptive title.</FormDescription>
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
                <Textarea placeholder="Provide as much detail as possible..." className="min-h-[120px]" {...field} />
              </FormControl>
              <FormDescription>Include details like the exact location, duration, and impact of the issue.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Roads">Roads</SelectItem>
                    <SelectItem value="Waste">Waste Management</SelectItem>
                    <SelectItem value="Water">Water Supply</SelectItem>
                    <SelectItem value="Electricity">Electricity</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          {watchedCategory === 'Other' && (
            <FormField
              control={form.control}
              name="otherCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Category</FormLabel>
                  <FormControl>
                    <Input placeholder="Please specify the category" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                 <div className="flex gap-2">
                    <FormControl>
                        <Input placeholder="Enter address or lat, long" {...field} />
                    </FormControl>
                    <Button type="button" variant="outline" onClick={handleGetLocation} disabled={isLocating}>
                      {isLocating ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                      <span className="sr-only">Get Location</span>
                    </Button>
                </div>
                <FormDescription>Auto-detect your location or enter it manually.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
         <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Photo</FormLabel>
              <FormControl>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                            {fileName ? (
                                <p className="font-semibold text-sm text-foreground">{fileName}</p>
                            ) : (
                                <>
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
                                </>
                            )}
                        </div>
                        <Input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (loadEvent) => {
                                        const base64 = loadEvent.target?.result as string;
                                        field.onChange(base64);
                                        setFileName(file.name);
                                    }
                                    reader.readAsDataURL(file);
                                } else {
                                    field.onChange('');
                                    setFileName(null);
                                }
                            }}
                        />
                    </label>
                </div>
              </FormControl>
              <FormDescription>A picture is worth a thousand words. Please upload a photo of the issue.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting || serverFeedback.success}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Issue
        </Button>
      </form>
    </Form>
  );
}