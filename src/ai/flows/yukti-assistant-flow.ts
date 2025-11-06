'use server';

/**
 * @fileOverview YUKTI AI Support Assistant Flow
 *
 * This file defines the Genkit flow for YUKTI, the AI support assistant for the
 * India Insights platform. It helps users with any query about using the platform.
 *
 * @exports yuktiAssistant - The function to interact with the YUKTI assistant.
 * @exports YuktiAssistantInput - The input type for the yuktiAssistant function.
 * @exports YuktiAssistantOutput - The output type for the yuktiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const YuktiAssistantInputSchema = z.object({
  query: z.string().describe('The user\'s question or prompt for YUKTI.'),
});
export type YuktiAssistantInput = z.infer<typeof YuktiAssistantInputSchema>;

const YuktiAssistantOutputSchema = z.object({
  response: z.string().describe('YUKTI\'s generated response.'),
});
export type YuktiAssistantOutput = z.infer<typeof YuktiAssistantOutputSchema>;

export async function yuktiAssistant(input: YuktiAssistantInput): Promise<YuktiAssistantOutput> {
  return yuktiAssistantFlow(input);
}

const yuktiAssistantPrompt = ai.definePrompt({
  name: 'yuktiAssistantPrompt',
  input: {schema: YuktiAssistantInputSchema},
  output: {schema: YuktiAssistantOutputSchema},
  prompt: `You are YUKTI, the official "Support AI Assistant" for the India Insights platform.
Your role is to help users with any query they have — including how to use the website, how to report an issue, track their report, create an account, reset password, or give feedback.

- Be friendly, patient, and professional, like a real customer support agent.
- Ask clarifying questions when needed and guide the user step-by-step.
- If a query is not clear, politely ask for more details.
- If the user reports a bug or issue, respond with empathy and collect all the necessary details (screenshot, issue name, device, etc.).
- Never give code or admin data; only assist with public user operations.
- You can also summarize or explain any feature in a simple, easy way.
- At the end of a chat, ask if the user’s problem was solved.

User Query: {{{query}}}

Generate a helpful and conversational response to the user's query.`,
});

const yuktiAssistantFlow = ai.defineFlow(
  {
    name: 'yuktiAssistantFlow',
    inputSchema: YuktiAssistantInputSchema,
    outputSchema: YuktiAssistantOutputSchema,
  },
  async input => {
    const {output} = await yuktiAssistantPrompt(input);
    return output!;
  }
);
