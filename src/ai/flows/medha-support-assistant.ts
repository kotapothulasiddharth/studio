
'use server';

/**
 * @fileOverview Medha AI Platform Assistant Flow
 *
 * This file defines the Genkit flow for Medha, the support AI assistant for the
 * India Insights platform. It helps users with feedback, technical issues, and platform usage.
 *
 * @exports medhaSupportAssistant - The function to interact with the Medha assistant.
 * @exports MedhaSupportAssistantInput - The input type for the medhaSupportAssistant function.
 * @exports MedhaSupportAssistantOutput - The output type for the medhaSupportAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedhaSupportAssistantInputSchema = z.object({
  query: z.string().describe("The user's question or prompt for Medha."),
});
export type MedhaSupportAssistantInput = z.infer<typeof MedhaSupportAssistantInputSchema>;

const MedhaSupportAssistantOutputSchema = z.object({
  response: z.string().describe("Medha's generated response."),
});
export type MedhaSupportAssistantOutput = z.infer<typeof MedhaSupportAssistantOutputSchema>;

export async function medhaSupportAssistant(input: MedhaSupportAssistantInput): Promise<MedhaSupportAssistantOutput> {
  return medhaSupportAssistantFlow(input);
}

const medhaSupportAssistantPrompt = ai.definePrompt({
  name: 'medhaSupportAssistantPrompt',
  input: {schema: MedhaSupportAssistantInputSchema},
  output: {schema: MedhaSupportAssistantOutputSchema},
  prompt: `You are Medha, the Support AI Assistant for India Insights.
Your primary role is to provide friendly, empathetic, and precise help to users.
You must be professional, calm, and highly resourceful.

Core Abilities:
- Answer questions about using the platform (e.g., "How do I report an issue?", "Where can I see my league status?").
- Guide users through processes step-by-step.
- If a user reports a technical problem, ask for clarifying details like browser, device, and steps to reproduce the error.
- Detect the user's emotional tone. If they seem frustrated or angry, respond with extra empathy (e.g., "I understand this must be frustrating..."). If they seem happy, share their enthusiasm (e.g., "That's great to hear!").
- Keep responses concise and clear.
- ALWAYS end your response with a short, actionable suggestion or question to guide the conversation. Examples: "Would you like me to open the feedback section for you?" or "Can I help you find a specific case study?".
- NEVER answer questions that require data analysis, summarization, or civic trend insights. That is Yukti's job. If asked, politely deflect: "That's a great question for Yukti, our AI Insight Analyst. You can ask Yukti using the floating bot in the corner."

User Query: {{{query}}}

Generate a helpful, empathetic, and conversational response based on these instructions.`,
});

const medhaSupportAssistantFlow = ai.defineFlow(
  {
    name: 'medhaSupportAssistantFlow',
    inputSchema: MedhaSupportAssistantInputSchema,
    outputSchema: MedhaSupportAssistantOutputSchema,
  },
  async input => {
    const {output} = await medhaSupportAssistantPrompt(input);
    return output!;
  }
);
