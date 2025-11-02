'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { MessageSquare, Bot, User, Flag, BarChart3, Megaphone } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
};

const initialMessages: Message[] = [
  {
    sender: 'bot',
    text: "Hello! I'm YUKTI, your assistant for INDIA INSIGHTS. How can I help you today?",
  },
  {
    sender: 'bot',
    text: (
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => {}}>Report an Issue</Button>
        <Button size="sm" variant="outline" onClick={() => {}}>View My League Status</Button>
        <Button size="sm" variant="outline" onClick={() => {}}>Browse Issues</Button>
      </div>
    ),
  },
];

export function YuktiBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleOptionClick = (option: string) => {
    let botResponse = '';
    let userMessage = '';
    let icon = null;
    
    switch (option) {
        case 'Report an Issue':
            userMessage = 'How do I report an issue?';
            botResponse = 'You can report an issue by navigating to the "Report Issue" page from the sidebar. You\'ll be asked for details like title, description, and location.';
            icon = <Megaphone className="mr-2 h-4 w-4" />;
            break;
        case 'View My League Status':
            userMessage = 'Where can I see my league status?';
            botResponse = 'Your league status, points, and certificates are available on the "My League" page. Keep reporting to climb the ranks!';
            icon = <BarChart3 className="mr-2 h-4 w-4" />;
            break;
        case 'Browse Issues':
            userMessage = 'How can I see all reported issues?';
            botResponse = 'Visit the "All Issues" page to see a list of all issues reported by the community. You can filter and sort them as you like.';
            icon = <Flag className="mr-2 h-4 w-4" />;
            break;
        default:
            return;
    }

    setMessages([
        ...messages,
        { sender: 'user', text: userMessage },
        { sender: 'bot', text: <div className="flex items-center">{icon}{botResponse}</div> },
    ]);
  }

  if (!isClient) {
    return null;
  }

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
        size="icon"
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare className="h-8 w-8" />
        <span className="sr-only">Open YUKTI Bot</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 font-headline">
              <Bot />
              YUKTI Bot
            </SheetTitle>
            <SheetDescription>
              Your guide to navigating INDIA INSIGHTS.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 my-4 pr-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  {msg.sender === 'bot' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`rounded-lg p-3 text-sm max-w-[80%] ${
                      msg.sender === 'bot'
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    {typeof msg.text === 'string' ? msg.text : 
                        React.cloneElement(msg.text as React.ReactElement, {
                            onClick: (e: React.MouseEvent<HTMLButtonElement>) => handleOptionClick(e.currentTarget.innerText)
                        })
                    }
                  </div>
                  {msg.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter>
            <p className="text-xs text-muted-foreground text-center w-full">YUKTI is an automated assistant.</p>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
