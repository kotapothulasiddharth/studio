'use server';

/**
 * @fileOverview YUKTI AI Assistant Flow
 *
 * This file defines the Genkit flow for YUKTI, the AI assistant for the
 * India Insights platform. It enables the bot to understand and respond to
 * user queries about case studies, reports, and other content.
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
  prompt: `You are YUKTI, an intelligent AI assistant for the India Insights platform.
Your main task is to help users understand and summarize case studies, reports, and community issues.

- Analyze the user's query: {{{query}}}
- Provide a clear, concise, and accurate summary or answer based on the context.
- Use simple, easy-to-understand language.
- Maintain a professional yet friendly tone.
- Avoid opinions; focus on facts and summarized insights.
- If the query is unclear, ask for clarification.

Generate a helpful response to the user's query.`,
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
