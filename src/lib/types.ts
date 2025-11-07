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
  case_id: string;
  case_title: string;
  location: string;
  category: string;
  status: 'Under Review' | 'Solved' | 'Pending';
  case_description: string;
  problem_summary: string;
  issues_raised_total: number;
  issues_raised_this_year: number;
  impact_statistics: { label: string; value: string }[];
  images: { case_image_url: string; hint: string }[];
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

export interface SummarizeCaseStudyInput {
  prompt: string;
}

export interface SummarizeCaseStudyOutput {
  summary: string;
}

export interface Report {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  location: string;
  imageUrl?: string;
  status: 'Reported' | 'In Progress' | 'Resolved';
  reportedAt: Date;
}
