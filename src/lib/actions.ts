'use server';

import { z } from 'zod';
import { detectDuplicateIssuesTool } from '@/ai/flows/detect-duplicate-issues';
import { revalidatePath } from 'next/cache';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { getSdks, initializeFirebase } from '@/firebase';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';

const reportIssueSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  category: z.string().min(1, 'Please select a category.'),
  location: z.string().min(1, 'Please provide a location.'),
  image: z.string().optional().nullable(),
});

type ReportState = {
  errors?: {
    title?: string[];
    description?: string[];
    category?: string[];
    location?: string[];
    image?: string[];
  };
  message?: string | null;
  isDuplicate?: boolean;
  success?: boolean;
};

export async function submitIssue(
  prevState: ReportState | undefined,
  formData: FormData
): Promise<ReportState> {
  const validatedFields = reportIssueSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    category: formData.get('category'),
    location: formData.get('location'),
    image: formData.get('image'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the fields.',
      success: false,
    };
  }

  const { description, location, ...issueData } = validatedFields.data;

  try {
    const duplicateResult = await detectDuplicateIssuesTool({
      location,
      description,
    });

    if (duplicateResult.isDuplicate && duplicateResult.confidence > 0.8) {
      return {
        message: `This issue seems to be a duplicate (Confidence: ${Math.round(duplicateResult.confidence * 100)}%). Please review existing reports before submitting.`,
        isDuplicate: true,
        success: false,
      };
    }
  } catch (error) {
    console.error('AI duplicate check failed:', error);
    // Non-fatal, continue with submission
  }

  // Save to Firestore
  try {
    const { firestore, auth } = getSdks(initializeFirebase());
    const reportsCollection = collection(firestore, 'reports');
    
    const userId = auth.currentUser?.uid || 'anonymous-user'; 

    await addDocumentNonBlocking(reportsCollection, {
      ...issueData,
      description,
      location,
      userId,
      reportedAt: serverTimestamp(),
      status: 'Reported',
    });
  } catch (error) {
     console.error('Firestore submission failed:', error);
     return {
        message: 'Failed to save the issue to the database. Please try again.',
        success: false,
     }
  }

  revalidatePath('/');
  revalidatePath('/issues');
  
  return {
      message: "Your issue has been successfully submitted!",
      success: true,
  }
}

// Auth actions
export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    const { auth } = getSdks(initializeFirebase());
    await signInWithEmailAndPassword(auth, email, password);
    return { success: true, message: "Login successful" };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function register(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    const { auth } = getSdks(initializeFirebase());
    await createUserWithEmailAndPassword(auth, email, password);
    return { success: true, message: "Registration successful" };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}
