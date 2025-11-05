'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { currentUser } from '@/lib/data';
import type { CaseStudyComment } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { MessageCircle, Send } from 'lucide-react';

interface CaseStudyCommentsProps {
  caseStudyId: string;
}

// Mock data for initial comments
const initialComments: CaseStudyComment[] = [
  {
    id: 'comment-1',
    caseStudyId: 'CS001',
    user: {
      name: 'Riya Singh',
      avatarUrl: 'https://i.pravatar.cc/150?u=riya',
      avatarHint: 'woman portrait',
    },
    date: new Date('2024-07-20T10:30:00Z'),
    text: 'This is a serious issue. I live nearby and the waste is piling up everywhere. Glad to see some action is being taken!',
  },
  {
    id: 'comment-2',
    caseStudyId: 'CS001',
    user: {
      name: 'Karan Verma',
      avatarUrl: 'https://i.pravatar.cc/150?u=karan',
      avatarHint: 'man portrait',
    },
    date: new Date('2024-07-21T14:00:00Z'),
    text: 'The community clean-up drives are a great start, but we need better infrastructure from the municipality to prevent this from happening again.',
  },
];

export function CaseStudyComments({ caseStudyId }: CaseStudyCommentsProps) {
  const [comments, setComments] = useState<CaseStudyComment[]>(initialComments);
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const commentToAdd: CaseStudyComment = {
      id: `comment-${Date.now()}`,
      caseStudyId: caseStudyId,
      user: {
        name: currentUser.name,
        avatarUrl: currentUser.avatarUrl,
        avatarHint: currentUser.avatarHint,
      },
      date: new Date(),
      text: newComment,
    };

    setComments([commentToAdd, ...comments]);
    setNewComment('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2">
          <MessageCircle /> Public Comments
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmitComment} className="flex flex-col gap-4 mb-6">
            <div className="flex gap-4">
                <Avatar>
                    <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint={currentUser.avatarHint} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Textarea
                    placeholder="Leave your feedback on this case..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={2}
                />
            </div>
            <Button type="submit" className="self-end" disabled={!newComment.trim()}>
                <Send className="mr-2 h-4 w-4" />
                Post Comment
            </Button>
        </form>

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-4">
              <Avatar>
                <AvatarImage src={comment.user.avatarUrl} alt={comment.user.name} data-ai-hint={comment.user.avatarHint} />
                <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{comment.user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(comment.date, { addSuffix: true })}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
