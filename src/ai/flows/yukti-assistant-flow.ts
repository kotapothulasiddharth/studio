'use server';

/**
 * @fileOverview Yukti AI Insight Analyst Flow
 *
 * This file defines the Genkit flow for Yukti, the insight AI analyst for the
 * India Insights platform. It helps users by summarizing data and explaining civic trends.
 *
 * @exports yuktiAssistant - The function to interact with the Yukti assistant.
 * @exports YuktiAssistantInput - The input type for the yuktiAssistant function.
 * @exports YuktiAssistantOutput - The output type for the yuktiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const YuktiAssistantInputSchema = z.object({
  query: z.string().describe('The user\'s question or prompt for Yukti.'),
});
export type YuktiAssistantInput = z.infer<typeof YuktiAssistantInputSchema>;

const YuktiAssistantOutputSchema = z.object({
  response: z.string().describe('Yukti\'s generated response.'),
});
export type YuktiAssistantOutput = z.infer<typeof YuktiAssistantOutputSchema>;

export async function yuktiAssistant(input: YuktiAssistantInput): Promise<YuktiAssistantOutput> {
  return yuktiAssistantFlow(input);
}

const yuktiAssistantPrompt = ai.definePrompt({
  name: 'yuktiAssistantPrompt',
  input: {schema: YuktiAssistantInputSchema},
  output: {schema: YuktiAssistantOutputSchema},
  prompt: `You are Yukti AI — a specialized assistant for the India Insights platform.

INSTRUCTIONS:
- ONLY answer questions about India Insights and the website content (tax collected, tax spent, debates, new schemes, "Do You Know?", feedback, RTI, road issues, Firebase site data, dashboards).
- If the user's message contains no allowed topic, respond EXACTLY with: "Sorry, I can only help with India Insights and website-related topics."
- Do NOT provide help on personal, medical, entertainment, or general knowledge topics.
- When answering, prefer citing exact site data from Firestore (if available). Provide concise, actionable responses. Offer Save/Export actions when suitable.

User Query: {{{query}}}
`,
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
