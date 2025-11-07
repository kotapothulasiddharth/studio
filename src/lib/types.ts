import { z } from 'zod';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: 'Roads' | 'Waste' | 'Water' | 'Electricity' | 'Other';
  status: 'Reported' | 'In Progress' | 'Resolved';
  imageUrl: string;
  imageHint: string;
  location: { lat: number; lng: number; name: string };
  reportedBy: string;
  reportedByName: string;
  reportedAt: Date;
  governmentDeadline: Date;
  upvotes: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  avatarHint: string;
  points: number;
  rank: number;
  issuesReported: number;
  issuesResolved: number;
  certificates: { id: string; name: string; date: Date }[];
}

export interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
  totalVotes: number;
  endsAt: Date;
}

export interface CaseStudy {
  id?: string; // Optional because it's the doc ID in Firestore
  case_id: string;
  title: string;
  location: string;
  category: string;
  status: 'Under Review' | 'Solved' | 'Pending';
  description: string;
  problem_summary: string;
  issues_raised_total: number;
  issues_raised_this_year: number;
  impact_statistics: { label: string; value: string }[];
  images: { url: string; hint: string }[];
  videos?: string[];
  solutions_taken: string;
  contributors: string[];
  source_links: { title: string; url: string }[];
  created_at: Date;
  updated_at: Date;
  analytics?: {
    monthly_trends: { month: string; issues: number }[];
    comments_count: number;
    likes: number;
  };
}

export interface CaseStudyComment {
  id: string;
  caseStudyId: string;
  user: {
    name: string;
    avatarUrl: string;
    avatarHint: string;
  };
  date: Date;
  text: string;
}

export const TextToSpeechInputSchema = z.string();
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

export const TextToSpeechOutputSchema = z.object({
  audio: z.string().describe('The base64 encoded WAV audio data URI.'),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;
