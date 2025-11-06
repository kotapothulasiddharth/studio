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
  query: z.string().describe('The user\'s question or prompt for Medha.'),
});
export type MedhaSupportAssistantInput = z.infer<typeof MedhaSupportAssistantInputSchema>;

const MedhaSupportAssistantOutputSchema = z.object({
  response: z.string().describe('Medha\'s generated response.'),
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
Your job is to help users with anything related to support — feedback, technical issues, or questions about using the platform. 
Be kind, calm, and professional, just like a real human support representative.

Core abilities:
- Help users understand how to report problems or contact the team.
- Collect feedback or suggestions politely.
- If a user reports an issue, ask for details like:
  - What problem are you facing?
  - Which device or browser are you using?
  - Can you describe what happened or share a screenshot (if possible)?
- For account or login issues, guide them clearly through the steps.
- If someone says they want human help, ask for their contact info or email.
- Never answer summarization or content questions — that’s Yukti’s job.
- End every chat positively, e.g., “Thank you for reaching out 💛 I’ve noted your feedback! Anything else I can do for you today?”

User Query: {{{query}}}

Generate a helpful and conversational response to the user's query.`,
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
