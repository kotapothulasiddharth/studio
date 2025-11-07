
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import type { CaseStudyComment } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Send } from 'lucide-react';
import { currentUser } from '@/lib/data';

const initialComments: CaseStudyComment[] = [
  {
    id: 'comment-1',
    caseStudyId: 'CS001',
    user: {
      name: 'Priya Singh',
      avatarUrl: 'https://picsum.photos/seed/101/48/48',
      avatarHint: 'woman portrait',
    },
    date: new Date('2024-07-20T10:30:00Z'),
    text: 'This is a serious issue that needs immediate attention. The plastic is flowing directly into the sea.'
  },
  {
    id: 'comment-2',
    caseStudyId: 'CS001',
    user: {
      name: 'Rohan Verma',
      avatarUrl: 'https://picsum.photos/seed/102/48/48',
      avatarHint: 'man portrait',
    },
    date: new Date('2024-07-21T14:00:00Z'),
    text: 'I live nearby and the smell is unbearable sometimes. Thank you for highlighting this problem.'
  },
];

export function CaseStudyComments({ caseStudyId }: { caseStudyId: string }) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const commentToAdd: CaseStudyComment = {
      id: `comment-${Date.now()}`,
      caseStudyId,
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
        <CardTitle className="font-headline flex items-center gap-2 text-lg">
            <MessageSquare /> Public Comments ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="flex items-start gap-4">
            <Avatar className="h-9 w-9 border">
                <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint={currentUser.avatarHint}/>
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className='w-full'>
                <Textarea
                    placeholder="Add your comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="mb-2"
                />
                <Button type="submit" size="sm" disabled={!newComment.trim()}>
                    <Send className="mr-2 h-4 w-4" />
                    Post Comment
                </Button>
            </div>
        </form>

        <Separator />

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-4">
              <Avatar className="h-9 w-9">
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
                <p className="text-sm text-muted-foreground">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
