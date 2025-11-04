'use server';

import { z } from 'zod';
import { detectDuplicateIssues } from '@/ai/flows/detect-duplicate-issues';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const reportIssueSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  category: z.string().min(1, 'Please select a category.'),
  otherCategory: z.string().optional(),
  location: z.string().min(1, 'Please provide a location.'),
  // In a real app, you would handle file uploads properly
  // For now, we'll just check for the presence of a file name.
  image: z.string().optional().nullable(),
}).refine(data => {
    if (data.category === 'Other') {
        return data.otherCategory && data.otherCategory.length > 0;
    }
    return true;
}, {
    message: 'Please specify the category.',
    path: ['otherCategory'],
});

type ReportState = {
  errors?: {
    title?: string[];
    description?: string[];
    category?: string[];
    otherCategory?: string[];
    location?: string[];
    image?: string[];
  };
  message?: string | null;
  isDuplicate?: boolean;
};

export async function submitIssue(
  prevState: ReportState,
  formData: FormData
): Promise<ReportState> {
  const validatedFields = reportIssueSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    category: formData.get('category'),
    otherCategory: formData.get('otherCategory'),
    location: formData.get('location'),
    image: formData.get('image'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the fields.',
    };
  }

  const { description, location } = validatedFields.data;

  try {
    const duplicateResult = await detectDuplicateIssues({
      location,
      description,
    });

    if (duplicateResult.isDuplicate && duplicateResult.confidence > 0.8) {
      return {
        message: `This issue seems to be a duplicate (Confidence: ${Math.round(duplicateResult.confidence * 100)}%). Please review existing reports before submitting.`,
        isDuplicate: true,
      };
    }
  } catch (error) {
    console.error('AI duplicate check failed:', error);
    // Non-fatal, continue with submission
  }

  // In a real app, you would save the data to a database here.
  console.log('New issue submitted:', validatedFields.data);

  revalidatePath('/');
  revalidatePath('/issues');
  redirect('/');
}

// Mock auth actions
export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email');
  console.log('Login attempt for:', email);
  redirect('/');
}

export async function register(prevState: any, formData: FormData) {
  const email = formData.get('email');
  console.log('Registration attempt for:', email);
  redirect('/login');
}
