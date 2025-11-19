
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { User, Send, Loader2, Info } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { yuktiAssistant } from '@/ai/flows/yukti-assistant-flow';
import { YuktiBotIcon } from '../icons/yukti-bot-icon';
import { useYuktiBot } from '@/context/yukti-bot-context';
import { cn } from '@/lib/utils';
import Link from 'next/link';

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
    text: 'Hello! I am Yukti, your AI Insight Analyst. I can help you understand civic data, summarize reports, and identify trends. What would you like to know?',
  },
  {
    id: 'init-2',
    sender: 'bot',
    text: (
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">Top issues in Delhi?</Button>
        <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">Summarize the plastic waste crisis</Button>
        <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">Show me resolved issues</Button>
      </div>
    ),
  },
];

const BLOCKED_MESSAGE = "Sorry, I can only help with India Insights and website-related topics.";

export function YuktiBot() {
  const { isYuktiOpen, setYuktiOpen } = useYuktiBot();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBlockedPopup, setShowBlockedPopup] = useState(false);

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
      const result = await yuktiAssistant({ query });

      if (result.response.trim() === BLOCKED_MESSAGE) {
        setShowBlockedPopup(true);
        setMessages(prev => prev.filter(m => m.id !== typingMessageId));
      } else {
        const botResponse: Message = {
            id: (Date.now() + 2).toString(),
            sender: 'bot',
            text: result.response,
        };
        setMessages(prev => prev.filter(m => m.id !== typingMessageId).concat(botResponse));
      }
    } catch (error) {
      console.error("Yukti Assistant Error:", error);
      const errorResponse: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'bot',
        text: "I'm sorry, I'm having trouble analyzing that request right now. Please try again in a moment.",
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

  return (
    <>
      <Button
        variant="default"
        className="fixed bottom-6 right-6 h-20 w-20 rounded-full shadow-lg p-0 bg-gradient-to-br from-purple-500 to-pink-500 hover:scale-105 transition-transform duration-300 animate-pulse"
        size="icon"
        onClick={() => setYuktiOpen(true)}
      >
        <YuktiBotIcon className="h-12 w-12 text-white" />
        <span className="sr-only">Open YUKTI Assistant</span>
      </Button>

      <Sheet open={isYuktiOpen} onOpenChange={setYuktiOpen}>
        <SheetContent className="flex flex-col w-full sm:max-w-md bg-black/80 backdrop-blur-xl border-white/10 text-white p-0">
          <SheetHeader className="p-4 border-b border-white/10">
            <SheetTitle className="flex items-center gap-3 text-white font-headline">
              <YuktiBotIcon className="h-8 w-8" />
              YUKTI Assistant
            </SheetTitle>
            <SheetDescription className="text-white/60">
             Your AI Insight Analyst for civic data.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 my-4 px-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={cn('flex items-start gap-3', msg.sender === 'user' ? 'justify-end' : '')}>
                  {msg.sender === 'bot' && (
                    <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                      <AvatarFallback className="bg-transparent">
                        <YuktiBotIcon className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn('rounded-xl p-3 text-sm max-w-[85%] border', 
                    msg.sender === 'bot'
                      ? 'bg-white/5 border-white/10 text-white/90 rounded-bl-none'
                      : 'bg-blue-500/10 border-blue-400/20 text-white rounded-br-none'
                  )}>
                    {renderMessageContent(msg)}
                  </div>
                  {msg.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                       <AvatarFallback className="bg-white/10 border border-white/20">
                        <User className="h-5 w-5 text-white/70" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
           <div className="p-4 border-t border-white/10">
                <form
                className="flex w-full items-center space-x-2"
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                >
                    <Input
                    type="text"
                    placeholder="Ask about schemes, taxes..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={isSubmitting}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:ring-purple-500 focus:ring-2"
                    />
                    <Button type="submit" size="icon" disabled={isSubmitting} className="bg-purple-600 hover:bg-purple-500 text-white">
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </form>
                <p className="text-xs text-white/40 text-center w-full pt-3">Let's make our communities better, together!</p>
           </div>
        </SheetContent>
      </Sheet>

      <AlertDialog open={showBlockedPopup} onOpenChange={setShowBlockedPopup}>
        <AlertDialogContent className="bg-black/80 backdrop-blur-xl border-white/20 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
                <Info className="text-yellow-400" />
                Query Out of Scope
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/80">
              {BLOCKED_MESSAGE}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
             <Button variant="outline" onClick={() => setShowBlockedPopup(false)} className="text-white border-white/20 hover:bg-white/10">
                Ask something else
             </Button>
             <Link href="/" passHref>
                <Button className="bg-purple-600 hover:bg-purple-500 text-white" onClick={() => setShowBlockedPopup(false)}>
                    Visit India Insights
                </Button>
             </Link>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
