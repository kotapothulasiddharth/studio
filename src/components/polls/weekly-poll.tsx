'use client';

import type { Poll } from "@/lib/types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";

type WeeklyPollProps = {
    poll: Poll;
};

export function WeeklyPoll({ poll }: WeeklyPollProps) {
    const [voted, setVoted] = useState<string | null>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleVote = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const selectedOption = formData.get('poll-option') as string;
        if (selectedOption) {
            setVoted(selectedOption);
        }
    }

    if (!isClient) {
        return null; // or a loading skeleton
    }

    return (
        <form onSubmit={handleVote}>
            <RadioGroup name="poll-option" className="space-y-4">
                {poll.options.map(option => {
                    const percentage = voted ? Math.round((option.votes / poll.totalVotes) * 100) : 0;
                    return (
                        <div key={option.id}>
                             <div className="flex items-center space-x-2 mb-2">
                                <RadioGroupItem value={option.id} id={option.id} disabled={!!voted} />
                                <Label htmlFor={option.id} className="flex-1">{option.text}</Label>
                                {voted && <span className="text-sm font-bold">{percentage}%</span>}
                            </div>
                            {voted && <Progress value={percentage} className="h-2" />}
                        </div>
                    );
                })}
            </RadioGroup>
            {!voted && (
                <Button type="submit" className="mt-6 w-full">Vote</Button>
            )}
            {voted && (
                <p className="text-sm text-muted-foreground mt-4 text-center">Thank you for your vote!</p>
            )}
        </form>
    );
}
