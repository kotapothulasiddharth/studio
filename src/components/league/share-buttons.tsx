
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Share2 } from "lucide-react";
import { useEffect, useState } from "react";

// Inline SVGs for social media icons
const TwitterIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><title>Twitter</title><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.52 8.52 0 0 1-5.33 1.84c-.34 0-.68-.02-1.01-.06C2.61 19.4 4.28 20 6.12 20c7.34 0 11.35-6.08 11.35-11.35 0-.17 0-.34-.01-.51.78-.57 1.45-1.28 1.99-2.08z"/></svg>;
const FacebookIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><title>Facebook</title><path d="M22.675 0h-21.35C.59 0 0 .59 0 1.325v21.35C0 23.41.59 24 1.325 24H12.82v-9.29H9.69v-3.62h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.33 0 2.46.1 2.79.14v3.24h-1.9c-1.5 0-1.79.71-1.79 1.75v2.31h3.59l-.47 3.62h-3.12V24h5.69c.73 0 1.32-.59 1.32-1.32V1.32C24 .59 23.4.01 22.675 0z"/></svg>;
const WhatsAppIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><title>WhatsApp</title><path d="M12.001 2.002c-5.523 0-10 4.477-10 10 0 2.251.745 4.335 2.031 6.01L2 22l4.133-1.08a9.94 9.94 0 0 0 5.868 1.998c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.164a8.134 8.134 0 0 1-4.14-1.15l-.297-.176-3.085.807.82-3.02-.194-.31a8.14 8.14 0 0 1-1.25-4.316c0-4.512 3.66-8.171 8.172-8.171 4.512 0 8.17 3.66 8.17 8.17s-3.657 8.17-8.17 8.17zm4.49-6.49-2.47-1.22-.424.213c-.156.078-1.07 1.05-1.07 1.05s-.312.313-.625.156c-1.017-.547-1.875-1.25-2.657-2.031-.625-.625-1.172-1.406-1.172-1.406s-.08-.157.08-.313l.47-.547-.47-1.172c-.156-.47-.94-.937-.94-.937s-.312-.08-.546.08c-.235.156-.47.47-.47.47s-.625.625-.625 1.563c0 .937.625 1.874 1.25 2.5 1.014 1.014 2.186 1.718 3.592 1.95.235.08.704.08.938-.156.234-.235.937-1.094.937-1.094s.156-.235 0-.39z"/></svg>;


type ShareButtonsProps = {
    rank: number;
    points: number;
};

export function ShareButtons({ rank, points }: ShareButtonsProps) {
    const [appUrl, setAppUrl] = useState('');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setAppUrl(window.location.origin);
        setIsClient(true);
    }, []);

    if (!isClient) {
      return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Share2 /> Share Your Progress
                </CardTitle>
                <CardDescription>Let your friends know about your contributions!</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
                <div className="h-10 w-40 rounded-md bg-muted animate-pulse" />
                <div className="h-10 w-44 rounded-md bg-muted animate-pulse" />
                <div className="h-10 w-48 rounded-md bg-muted animate-pulse" />
            </CardContent>
        </Card>
      );
    }
    
    const shareText = `I'm ranked #${rank} with ${points} points on INDIA INSIGHTS! Join me in making our community better.`;

    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(appUrl)}`;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(appUrl)}&quote=${encodeURIComponent(shareText)}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + appUrl)}`;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Share2 /> Share Your Progress
                </CardTitle>
                <CardDescription>Let your friends know about your contributions!</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
                <Button variant="outline" asChild>
                    <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
                        <TwitterIcon />
                        <span className="ml-2">Share on Twitter</span>
                    </a>
                </Button>
                <Button variant="outline" asChild>
                    <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                        <FacebookIcon />
                        <span className="ml-2">Share on Facebook</span>
                    </a>
                </Button>
                <Button variant="outline" asChild>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon />
                        <span className="ml-2">Share on WhatsApp</span>
                    </a>
                </Button>
            </CardContent>
        </Card>
    );
}
