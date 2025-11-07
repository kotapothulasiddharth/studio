
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { User, Send, Loader2, Bot, LifeBuoy, FileUp, CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { medhaSupportAssistant } from '@/ai/flows/medha-support-assistant';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HelpCenter } from './help-center';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
  isTyping?: boolean;
};

// Sub-component for the chat section
function ChatSection() {
    const initialMessages: Message[] = [
        {
            id: 'init-1',
            sender: 'bot',
            text: 'Hello! I am Medha, your support assistant. I can help with app usage, issue reporting, and more. How can I assist you today? 😊',
        },
        {
            id: 'init-2',
            sender: 'bot',
            text: (
            <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline">How to report an issue?</Button>
                <Button size="sm" variant="outline">Show my submitted reports</Button>
                <Button size="sm" variant="outline">Explain government schemes</Button>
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
    const [fileName, setFileName] = useState<string | null>(null);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!feedbackText.trim() && rating === 0) {
            toast({
                title: "Incomplete Feedback",
                description: "Please provide some text or a rating.",
                variant: "destructive"
            });
            return;
        }

        setIsSubmitting(true);
        const feedbackData = {
            user_id: user?.uid || 'anonymous',
            name: user?.displayName || 'Anonymous',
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
        return (
             <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h2 className="text-xl font-semibold">Thank you, {user?.displayName || 'friend'}!</h2>
                <p className="text-muted-foreground">Your feedback helps us grow. 🌱</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="p-1 space-y-4 rounded-xl">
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

            <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">How would you rate your experience?</label>
                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                        <button
                            type="button"
                            key={num}
                            onClick={() => setRating(num)}
                            className={cn("p-2 rounded-lg border text-2xl transition-all duration-200 ease-in-out transform hover:scale-110",
                                rating >= num 
                                ? "bg-primary/20 border-primary text-yellow-400" 
                                : "bg-muted text-muted-foreground/50 hover:bg-accent"
                            )}
                        >
                            ⭐
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Attach a screenshot (optional)</label>
                 <label htmlFor="file-upload" className="flex items-center gap-3 px-4 py-2 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted">
                    <FileUp className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{fileName || 'Upload a file'}</span>
                </label>
                <Input id="file-upload" type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || null)} />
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

  useEffect(() => {
    setIsClient(true);
  }, [isOpen]);
  
  if (!isClient) return null;

  return (
    <>
      <Button
        variant="outline"
        className="fixed bottom-6 left-6 h-12 rounded-full shadow-lg px-4 data-[state=open]:hidden"
        onClick={() => setIsOpen(true)}
      >
        <LifeBuoy className="mr-2 h-5 w-5" />
        Support
      </Button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col p-0">
           <SheetHeader className="p-6 pb-2">
             <SheetTitle className="text-center font-headline text-xl">
                Need Help? Talk to Medha
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex flex-col min-h-0 px-6 pb-6">
            <Tabs defaultValue="chat" className="flex flex-col flex-1">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="chat">💬 Chat</TabsTrigger>
                    <TabsTrigger value="feedback">📝 Feedback</TabsTrigger>
                    <TabsTrigger value="help">📊 Help Center</TabsTrigger>
                </TabsList>
                <TabsContent value="chat" className="flex-1 flex flex-col min-h-0">
                    <ChatSection />
                </TabsContent>
                <TabsContent value="feedback">
                    <FeedbackSection />
                </TabsContent>
                <TabsContent value="help">
                    <HelpCenter />
                </TabsContent>
            </Tabs>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
