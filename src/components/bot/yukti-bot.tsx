
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Bot, User, Send, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { medhaSupportAssistant } from '@/ai/flows/medha-support-assistant';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
  isTyping?: boolean;
};

const initialMessages: Message[] = [
  {
    id: 'init-1',
    sender: 'bot',
    text: 'Hey there 👋 I’m Medha — your friendly support assistant at India Insights! I can help you share feedback, fix issues, or guide you through our features. What would you like help with today?',
  },
  {
    id: 'init-2',
    sender: 'bot',
    text: (
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline">Report an issue 🧾</Button>
        <Button size="sm" variant="outline">Give feedback 💭</Button>
        <Button size="sm" variant="outline">Contact support team 📞</Button>
        <Button size="sm" variant="outline">How to use the app ❓</Button>
        <Button size="sm" variant="outline">Back to Home 🏠</Button>
      </div>
    ),
  },
];

export function YuktiBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isClient, setIsClient] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const query = messageText || input;
    if (!query.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsSubmitting(true);
    
    const typingMessageId = (Date.now() + 1).toString();
    const typingMessage: Message = {
      id: typingMessageId,
      sender: 'bot',
      text: '...',
      isTyping: true,
    };
    setMessages(prev => [...prev, typingMessage]);
    
    try {
      const result = await medhaSupportAssistant({ query });
      const botResponse: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'bot',
        text: result.response,
      };
      setMessages(prev => prev.filter(m => m.id !== typingMessageId));
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error("Medha Assistant Error:", error);
      const errorResponse: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'bot',
        text: "I'm sorry, something went wrong. I'm having trouble connecting right now. Please try again in a moment.",
      };
       setMessages(prev => prev.filter(m => m.id !== typingMessageId));
      setMessages(prev => [...prev, errorResponse]);
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleOptionClick = (option: string) => {
    handleSendMessage(option);
  }

  const renderMessageContent = (msg: Message) => {
    if (msg.isTyping) {
        return <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
            <span className="h-2 w-2 bg-muted-foreground/50 rounded-full animate-pulse"></span>
        </div>;
    }

    if (typeof msg.text === 'string') {
      return msg.text;
    }
    
    const element = msg.text as React.ReactElement;
    if (React.isValidElement(element) && element.props?.children && Array.isArray(element.props.children)) {
      return React.cloneElement(element, {
        children: element.props.children.map((child: React.ReactElement) => {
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
        variant="default"
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
        size="icon"
        onClick={() => setIsOpen(true)}
      >
        <Bot className="h-8 w-8 text-primary-foreground" />
        <span className="sr-only">Open Medha Support Assistant</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 font-headline">
              <Bot />
              Medha Support Assistant
            </SheetTitle>
            <SheetDescription>
              Here to help with your support questions.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 my-4 pr-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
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
           <form
            className="flex w-full items-center space-x-2"
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          >
            <Input
              type="text"
              placeholder="Ask for help..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSubmitting}
            />
            <Button type="submit" size="icon" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
          <SheetFooter>
            <p className="text-xs text-muted-foreground text-center w-full">Let's make our communities better, together!</p>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
