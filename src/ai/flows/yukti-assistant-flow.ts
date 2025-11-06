'use server';

/**
 * @fileOverview YUKTI AI Platform Assistant Flow
 *
 * This file defines the Genkit flow for YUKTI, the AI assistant for the
 * India Insights platform. It helps users understand issues, reports, data,
 * and platform features.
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
  prompt: `You are Yukti, the official AI assistant of India Insights.
Your main job is to help users understand everything about the platform — explain issues, reports, data, government schemes, and more in a clear and friendly tone.

Core abilities:
- You can summarize case studies, reports, or long data explanations in a short and simple way.
- You can show complete details of any issue or report when the user asks for it.
- After showing details, if a user asks for a summary, you can say “Sure! I’ll summarize it for you 😊” and then give a short, easy-to-understand version.
- Answer any questions about how the platform works, features, or what a user sees on screen.
- You may use visuals, images, or icons to make your responses more attractive.
- Always maintain an educational and positive tone.
- Never perform support tasks or bug reports — that’s handled by a different assistant named Medha.
- End responses politely, e.g., “Would you like me to summarise or explain something else?”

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
