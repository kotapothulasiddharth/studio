
import type { Issue, User, Poll } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id) || { imageUrl: '', imageHint: '' };

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    avatarUrl: findImage('user1').imageUrl,
    avatarHint: findImage('user1').imageHint,
    points: 1250,
    rank: 1,
    issuesReported: 15,
    issuesResolved: 12,
    certificates: [
      { id: 'cert-1', name: 'Community Champion - Q1 2024', date: new Date('2024-04-01') },
      { id: 'cert-2', name: 'Top Reporter - March 2024', date: new Date('2024-03-31') },
    ],
  },
  {
    id: 'user-2',
    name: 'Sanya Gupta',
    email: 'sanya.gupta@example.com',
    avatarUrl: findImage('user2').imageUrl,
    avatarHint: findImage('user2').imageHint,
    points: 980,
    rank: 2,
    issuesReported: 11,
    issuesResolved: 8,
    certificates: [],
  },
   {
    id: 'user-3',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@example.com',
    avatarUrl: findImage('user3').imageUrl,
    avatarHint: findImage('user3').imageHint,
    points: 850,
    rank: 3,
    issuesReported: 9,
    issuesResolved: 7,
    certificates: [
      { id: 'cert-3', name: 'Waste Warrior - Feb 2024', date: new Date('2024-02-28') },
    ],
  },
  {
    id: 'user-4',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    avatarUrl: 'https://picsum.photos/seed/4/48/48',
    avatarHint: 'woman portrait',
    points: 720,
    rank: 4,
    issuesReported: 8,
    issuesResolved: 5,
    certificates: [],
  },
  {
    id: 'user-5',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    avatarUrl: 'https://picsum.photos/seed/5/48/48',
    avatarHint: 'man portrait',
    points: 680,
    rank: 5,
    issuesReported: 7,
    issuesResolved: 6,
    certificates: [],
  },
];

// Note: The number of issues here is less than the chart totals.
// The chart on the dashboard page will reflect the status counts from this array.
// To match the user-provided totals (120 reported, 85 in progress, 60 resolved),
// we are adjusting the statuses below. A real implementation would fetch a larger dataset.
const createIssues = () => {
  const baseIssues: Omit<Issue, 'id' | 'status'>[] = [
    {
      title: 'Large pothole on MG Road',
      description: 'A very large and dangerous pothole has formed on MG Road near the main intersection. It has caused issues for multiple vehicles.',
      category: 'Roads',
      imageUrl: findImage('issue1').imageUrl,
      imageHint: findImage('issue1').imageHint,
      location: { lat: 28.6139, lng: 77.2090, name: 'MG Road, Delhi' },
      reportedBy: 'user-1',
      reportedByName: 'Aarav Sharma',
      reportedAt: new Date('2024-07-18T10:00:00Z'),
      governmentDeadline: new Date('2024-08-01T23:59:59Z'),
      upvotes: 142,
    },
    {
      title: 'Waste collection irregular in Sector 15',
      description: 'The garbage bins in Sector 15 have been overflowing for the past three days. Waste collection has become very irregular.',
      category: 'Waste',
      imageUrl: findImage('issue2').imageUrl,
      imageHint: findImage('issue2').imageHint,
      location: { lat: 28.5355, lng: 77.3910, name: 'Sector 15, Noida' },
      reportedBy: 'user-2',
      reportedByName: 'Sanya Gupta',
      reportedAt: new Date('2024-07-20T14:30:00Z'),
      governmentDeadline: new Date('2024-07-28T23:59:59Z'),
      upvotes: 88,
    },
    {
      title: 'Water pipe leaking for a week',
      description: 'There is a major water pipe leakage at the corner of 1st Main, Koramangala. A lot of clean water is being wasted daily.',
      category: 'Water',
      imageUrl: findImage('issue3').imageUrl,
      imageHint: findImage('issue3').imageHint,
      location: { lat: 12.9279, lng: 77.6271, name: 'Koramangala, Bengaluru' },
      reportedBy: 'user-1',
      reportedByName: 'Aarav Sharma',
      reportedAt: new Date('2024-07-10T09:00:00Z'),
      governmentDeadline: new Date('2024-07-17T23:59:59Z'),
      upvotes: 210,
    },
    {
      title: 'Streetlight not working',
      description: 'The main streetlight on Park Street has not been working for over a week, making the area unsafe at night.',
      category: 'Electricity',
      imageUrl: findImage('issue4').imageUrl,
      imageHint: findImage('issue4').imageHint,
      location: { lat: 22.5514, lng: 88.3514, name: 'Park Street, Kolkata' },
      reportedBy: 'user-2',
      reportedByName: 'Sanya Gupta',
      reportedAt: new Date('2024-07-15T20:00:00Z'),
      governmentDeadline: new Date('2024-07-25T23:59:59Z'),
      upvotes: 56,
    },
    {
      title: 'Unauthorized graffiti on public wall',
      description: 'A public wall near the city park has been vandalized with graffiti. It needs to be cleaned up to maintain the area\'s appearance.',
      category: 'Other',
      imageUrl: findImage('issue5').imageUrl,
      imageHint: findImage('issue5').imageHint,
      location: { lat: 19.0760, lng: 72.8777, name: 'City Park, Mumbai' },
      reportedBy: 'user-1',
      reportedByName: 'Aarav Sharma',
      reportedAt: new Date('2024-07-21T11:45:00Z'),
      governmentDeadline: new Date('2024-08-05T23:59:59Z'),
      upvotes: 34,
    },
  ];

  let allIssues: Issue[] = [];
  let idCounter = 1;
  const totalReported = 120;
  const totalInProgress = 85;
  const totalResolved = 60;
  const total = totalReported + totalInProgress + totalResolved;

  for (let i = 0; i < total; i++) {
    const baseIssue = baseIssues[i % baseIssues.length];
    let status: Issue['status'];

    if (i < totalResolved) {
      status = 'Resolved';
    } else if (i < totalResolved + totalInProgress) {
      status = 'In Progress';
    } else {
      status = 'Reported';
    }
    
    allIssues.push({
      ...baseIssue,
      id: `issue-${idCounter++}`,
      status: status,
      reportedAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24), // Spread out dates
      governmentDeadline: new Date(Date.now() + (30-i) * 1000 * 60 * 60 * 24)
    });
  }
  return allIssues;
};

export const issues: Issue[] = createIssues();

export const polls: Poll[] = [
  {
    id: 'poll-1',
    question: 'What is the most pressing issue in your area right now?',
    options: [
      { id: 'opt-1', text: 'Road Quality & Potholes', votes: 45 },
      { id: 'opt-2', text: 'Waste Management', votes: 22 },
      { id: 'opt-3', text: 'Water Supply & Quality', votes: 18 },
      { id: 'opt-4', text: 'Public Transport', votes: 15 },
    ],
    totalVotes: 100,
    endsAt: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
  },
];

export const currentUser = users[0];
