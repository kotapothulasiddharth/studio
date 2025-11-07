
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
