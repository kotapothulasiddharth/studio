
'use client';

import { useState, useMemo } from 'react';
import { IssueList } from '@/components/issues/issue-list';
import { issues as allIssues } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import type { Issue } from '@/lib/types';

export default function IssuesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const filteredIssues = useMemo(() => {
    let filtered = allIssues;

    if (searchTerm) {
      filtered = filtered.filter(issue =>
        issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        issue.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category !== 'all') {
      filtered = filtered.filter(issue => issue.category === category);
    }

    switch (sortBy) {
      case 'oldest':
        filtered.sort((a, b) => new Date(a.reportedAt).getTime() - new Date(b.reportedAt).getTime());
        break;
      case 'upvotes':
        filtered.sort((a, b) => b.upvotes - a.upvotes);
        break;
      case 'deadline':
        filtered.sort((a, b) => new Date(a.governmentDeadline).getTime() - new Date(b.governmentDeadline).getTime());
        break;
      case 'latest':
      default:
        filtered.sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime());
        break;
    }

    return filtered;
  }, [searchTerm, category, sortBy]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">All Issues</h1>
        <p className="text-muted-foreground">Browse all issues reported by the community.</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search issues..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <Select onValueChange={setCategory} value={category}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Roads">Roads</SelectItem>
              <SelectItem value="Waste">Waste</SelectItem>
              <SelectItem value="Water">Water</SelectItem>
              <SelectItem value="Electricity">Electricity</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={setSortBy} value={sortBy}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="upvotes">Most Upvotes</SelectItem>
              <SelectItem value="deadline">Deadline Soon</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <IssueList issues={filteredIssues} />
    </div>
  );
}
