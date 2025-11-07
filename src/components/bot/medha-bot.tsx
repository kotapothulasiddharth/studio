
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
import { User, Send, Loader2, Bot, MessageSquare, Star, ArrowLeft, LifeBuoy } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { medhaSupportAssistant } from '@/ai/flows/medha-support-assistant';
import { Card, CardDescription } from '@/components/ui/card';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
  isTyping?: boolean;
};

// Sub-component for the main menu
function MainOptions({ setView }: { setView: (view: 'chat' | 'feedback') => void }) {
  return (
    <div className="p-4 space-y-4">
       <Card 
        className="p-6 text-center cursor-pointer hover:bg-muted transition-colors"
        onClick={() => setView('chat')}
       >
        <div className="text-4xl mb-2">🤖</div>
        <h3 className="font-semibold text-lg">Chat with Medha</h3>
        <CardDescription>Get instant help with your questions.</CardDescription>
      </Card>
       <Card 
        className="p-6 text-center cursor-pointer hover:bg-muted transition-colors"
        onClick={() => setView('feedback')}
      >
        <div className="text-4xl mb-2">📝</div>
        <h3 className="font-semibold text-lg">Give Feedback</h3>
        <CardDescription>Help us improve the platform.</CardDescription>
      </Card>
    </div>
  );
}

// Sub-component for the chat section
function ChatSection() {
    const initialMessages: Message[] = [
        {
            id: 'init-1',
            sender: 'bot',
            text: 'Hello! I am Medha, your support assistant. How can I help you today? 😊',
        },
        {
            id: 'init-2',
            sender: 'bot',
            text: (
            <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline">How do I report an issue?</Button>
                <Button size="sm" variant="outline">View Case Studies</Button>
                <Button size="sm" variant="outline">Contact Us</Button>
            </div>
            ),
        },
    ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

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
    setMessages(prev => [...prev, { id: typingMessageId, sender: 'bot', text: '...', isTyping: true }]);
    
    try {
      const result = await medhaSupportAssistant({ query });
      const botResponse: Message = { id: (Date.now() + 2).toString(), sender: 'bot', text: result.response };
      setMessages(prev => prev.filter(m => m.id !== typingMessageId).concat(botResponse));
    } catch (error) {
      console.error("Medha Assistant Error:", error);
      const errorResponse: Message = { id: (Date.now() + 2).toString(), sender: 'bot', text: "I'm sorry, I encountered a problem. Please try again. 👍" };
      setMessages(prev => prev.filter(m => m.id !== typingMessageId).concat(errorResponse));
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

    if (typeof msg.text === 'string') return msg.text;
    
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
      <ScrollArea className="flex-1 my-4 pr-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              {msg.sender === 'bot' && (
                <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                  <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                </Avatar>
              )}
              <div className={`rounded-lg p-3 text-sm max-w-[85%] ${msg.sender === 'bot' ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'}`}>
                {renderMessageContent(msg)}
              </div>
              {msg.sender === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <form
        className="flex w-full items-center space-x-2 border-t pt-4"
        onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
      >
        <Input type="text" placeholder="Type your message..." value={input} onChange={(e) => setInput(e.target.value)} disabled={isSubmitting} />
        <Button type="submit" size="icon" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>
      </form>
    </>
  );
}

// Sub-component for the feedback section
function FeedbackSection() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const [rating, setRating] = useState(0);
    const [feedbackText, setFeedbackText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!feedbackText.trim()) {
            toast({
                title: "Incomplete Feedback",
                description: "Please provide some text for your feedback.",
                variant: "destructive"
            });
            return;
        }

        setIsSubmitting(true);
        const feedbackData = {
            user_id: user?.uid || 'anonymous',
            feedback_text: feedbackText,
            rating: rating,
            timestamp: serverTimestamp(),
        };

        try {
            if (!firestore) throw new Error("Firestore not available");
            const feedbacksCollection = collection(firestore, 'feedbacks');
            await addDocumentNonBlocking(feedbacksCollection, feedbackData);
            setSubmitted(true);
        } catch (error) {
            console.error("Error submitting feedback:", error);
             toast({
                title: "Submission Error",
                description: "Could not submit your feedback. Please try again.",
                variant: "destructive"
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return <p className="text-green-500 text-center mt-4">Thanks for your feedback! 🙏</p>;
    }

    return (
        <form onSubmit={handleSubmit} className="p-4 space-y-4 bg-card text-card-foreground rounded-xl shadow-lg border">
             <div>
                <h2 className="text-xl font-semibold text-primary mb-1">📝 Give Feedback</h2>
                <p className="text-sm text-muted-foreground">Your thoughts help us improve India Insights.</p>
            </div>
            <Textarea
                placeholder="Type your feedback here..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full p-3 bg-background border-border rounded-lg"
                rows={4}
            />

            <div className="flex items-center gap-2 mt-3">
                <span className="text-sm text-muted-foreground">Rating:</span>
                {[1, 2, 3, 4, 5].map((num) => (
                    <button
                        type="button"
                        key={num}
                        onClick={() => setRating(num)}
                        className={cn("p-2 rounded-lg border text-lg transition-colors",
                            rating >= num 
                            ? "bg-primary text-primary-foreground border-primary" 
                            : "bg-muted text-muted-foreground hover:bg-accent"
                        )}
                    >
                        ⭐
                    </button>
                ))}
            </div>

            <Button
                type="submit"
                className="w-full font-semibold"
                disabled={isSubmitting}
            >
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Feedback
            </Button>
        </form>
    );
}

// Main component that orchestrates views
export function MedhaBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [view, setView] = useState<'main' | 'chat' | 'feedback'>('main');

  useEffect(() => {
    setIsClient(true);
    // Reset view when sheet is closed
    if (!isOpen) {
        setTimeout(() => setView('main'), 200);
    }
  }, [isOpen]);
  
  if (!isClient) return null;

  const renderContent = () => {
    switch (view) {
      case 'chat':
        return <ChatSection />;
      case 'feedback':
        return <FeedbackSection />;
      case 'main':
      default:
        return <MainOptions setView={setView} />;
    }
  };

  return (
    <>
      <Button
        variant="outline"
        className="fixed bottom-6 left-6 h-12 rounded-full shadow-lg px-4"
        onClick={() => setIsOpen(true)}
      >
        <LifeBuoy className="mr-2 h-5 w-5" />
        Support
      </Button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
           <SheetHeader className="pr-10">
                {view !== 'main' && (
                     <Button variant="ghost" size="sm" className="absolute left-4 top-4 w-fit px-2" onClick={() => setView('main')}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                )}
             <SheetTitle className="text-center font-headline text-xl pt-1">
                Need Help? Talk to Medha 💬
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex flex-col min-h-0">
            {renderContent()}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
