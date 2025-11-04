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
import { MessageSquare, Bot, User, Flag, BarChart3, Megaphone, LifeBuoy, FileQuestion, SmilePlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
};

const initialMessages: Message[] = [
  {
    sender: 'bot',
    text: "Hey there! I’m YUKTI — your smart assistant. I can help you report civic issues, check government data, guide you through the app, or take your feedback. What would you like to do today?",
  },
  {
    sender: 'bot',
    text: (
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline">How do I report an issue?</Button>
        <Button size="sm" variant="outline">Explain 'My League'</Button>
        <Button size="sm" variant="outline">Give Feedback</Button>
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
    let userMessage = option;
    let icon = null;
    
    switch (option) {
        case 'How do I report an issue?':
            botResponse = 'Simple! Just go to the "Report Issue" page from the sidebar. You\'ll be asked for details like the title, a description, category, and location. Adding a photo helps a lot!';
            icon = <Megaphone className="mr-2 h-4 w-4" />;
            break;
        case 'Explain \'My League\'':
            botResponse = 'The "My League" page is where you can see your rank, points, and any certificates you\'ve earned by reporting issues. It’s a fun way to track your contributions to the community!';
            icon = <BarChart3 className="mr-2 h-4 w-4" />;
            break;
        case 'Give Feedback':
            botResponse = 'That\'s great! Your feedback is very important for improving INDIA INSIGHTS. What are your thoughts or suggestions?';
            icon = <SmilePlus className="mr-2 h-4 w-4" />;
            break;
        case 'Report an Issue': // Kept for backward compatibility if old buttons are cached
             userMessage = 'How do I report an issue?';
            botResponse = 'You can report an issue by navigating to the "Report Issue" page from the sidebar. You\'ll be asked for details like title, description, and location.';
            icon = <Megaphone className="mr-2 h-4 w-4" />;
            break;
        case 'View My League Status': // Kept for backward compatibility
             userMessage = 'Where can I see my league status?';
            botResponse = 'Your league status, points, and certificates are available on the "My League" page. Keep reporting to climb the ranks!';
            icon = <BarChart3 className="mr-2 h-4 w-4" />;
            break;
        case 'Browse Issues': // Kept for backward compatibility
             userMessage = 'How can I see all reported issues?';
            botResponse = 'Visit the "All Issues" page to see a list of all issues reported by the community. You can filter and sort them as you like.';
            icon = <Flag className="mr-2 h-4 w-4" />;
            break;
        default:
            botResponse = "I'm sorry, I didn't understand that. Let me find that for you or connect you with support.";
            icon = <FileQuestion className="mr-2 h-4 w-4" />;
            break;
    }

    setMessages([
        ...messages,
        { sender: 'user', text: userMessage },
        { sender: 'bot', text: <div className="flex items-start">{icon}{botResponse}</div> },
    ]);
  }

  const renderMessageContent = (msg: Message) => {
    if (typeof msg.text === 'string') {
      return msg.text;
    }
    
    const element = msg.text as React.ReactElement;
    // Check if the element and its children are valid before trying to clone
    if (element && element.props && element.props.children && Array.isArray(element.props.children)) {
      return React.cloneElement(element, {
        children: element.props.children.map((child: React.ReactElement) => {
          // Ensure child is a valid element with props and inner text for the key and onClick
          if (React.isValidElement(child) && child.props && typeof child.props.children === 'string') {
            return React.cloneElement(child, {
              key: child.props.children,
              onClick: (e: React.MouseEvent<HTMLButtonElement>) => handleOptionClick(e.currentTarget.innerText)
            });
          }
          return child;
        })
      });
    }

    return element;
  };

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
        <Bot className="h-8 w-8" />
        <span className="sr-only">Open YUKTI Bot</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 font-headline">
              <Bot />
              YUKTI
            </SheetTitle>
            <SheetDescription>
              Your guide to INDIA INSIGHTS.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 my-4 pr-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  {msg.sender === 'bot' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`rounded-lg p-3 text-sm max-w-[85%] ${
                      msg.sender === 'bot'
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    {renderMessageContent(msg)}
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
            <p className="text-xs text-muted-foreground text-center w-full">YUKTI is an AI assistant. Let's make our communities better, together!</p>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
