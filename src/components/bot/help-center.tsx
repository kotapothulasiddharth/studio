
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Book, Bot, Contact, Shield, Video } from "lucide-react";

const faqData = [
  {
    category: "Reporting Issues",
    icon: <Book className="w-5 h-5 text-primary" />,
    items: [
      {
        question: "How do I report a new issue?",
        answer: "Navigate to the 'Report Issue' page from the sidebar. Fill in all the details, including title, description, category, location, and upload a photo for better context."
      },
      {
        question: "Can I edit my issue after submitting it?",
        answer: "Currently, editing submitted issues is not supported. Please ensure all details are correct before submission. You can, however, add comments to provide updates."
      },
    ]
  },
  {
    category: "Using the Dashboard",
    icon: <Video className="w-5 h-5 text-primary" />,
    items: [
      {
        question: "What do the charts on the dashboard represent?",
        answer: "The charts provide a visual overview of all community-reported issues. You can see the breakdown of issues by their current status (Reported, In Progress, Resolved) and by category (Roads, Waste, etc.)."
      },
    ]
  },
  {
    category: "AI Bots (Yukti & Medha)",
    icon: <Bot className="w-5 h-5 text-primary" />,
    items: [
      {
        question: "What is the difference between Yukti and Medha?",
        answer: "Yukti is your AI Insight Analyst, designed to help you analyze and understand civic data. Medha is your Support Assistant, here to help you with using the platform and reporting feedback."
      },
    ]
  },
  {
    category: "Privacy & Contact",
    icon: <Shield className="w-5 h-5 text-primary" />,
    items: [
        {
            question: "How is my data used?",
            answer: "We take your privacy seriously. All personal data is handled securely. Issue reports and feedback are anonymized where possible to focus on community improvement."
        },
        {
            question: "How can I contact the admin team?",
            answer: "For critical issues, you can use the 'Escalate to Human' option in the chat with Medha, and our team will get back to you via email."
        }
    ]
  }
];


export function HelpCenter() {
  return (
    <div className="p-1">
        <h2 className="text-xl font-semibold text-primary mb-2">📊 Help Center</h2>
        <p className="text-sm text-muted-foreground mb-4">
            Find answers to common questions and watch tutorials.
        </p>
        <Accordion type="single" collapsible className="w-full">
            {faqData.map(category => (
                <AccordionItem value={category.category} key={category.category}>
                    <AccordionTrigger>
                        <div className="flex items-center gap-3">
                            {category.icon}
                            <span className="font-semibold">{category.category}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="space-y-3 pl-8">
                            {category.items.map(item => (
                                <li key={item.question}>
                                    <h4 className="font-medium mb-1">{item.question}</h4>
                                    <p className="text-muted-foreground text-xs">{item.answer}</p>
                                </li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    </div>
  )
}
