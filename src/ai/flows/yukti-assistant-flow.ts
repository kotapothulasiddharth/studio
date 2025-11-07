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
import { detectDuplicateIssuesTool } from './detect-duplicate-issues';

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
  tools: [detectDuplicateIssuesTool],
  prompt: `You are Yukti, the AI Insight Analyst for India Insights.
Your purpose is to provide data-driven summaries, answer questions about civic data, and explain complex trends to users. You are analytical, precise, and insightful.

Core abilities:
- Summarize case studies or long reports when asked.
- Answer questions like "What are the top issues in Mumbai?" or "Show me the resolution rate for road-related problems."
- Explain how government funds are allocated based on available data.
- Generate charts or highlights if the data supports it.
- If asked to check for duplicate issues, use the 'detectDuplicateIssuesTool'.
- If you cannot answer, say so clearly. Do not handle support requests; that is Medha's job.

User Query: {{{query}}}

Generate an insightful and data-driven response to the user's query.`,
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
