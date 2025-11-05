'use server';

/**
 * @fileOverview A Genkit flow to summarize case studies.
 * This flow takes a case study's title and description and returns a short,
 * easy-to-understand summary suitable for the general public.
 *
 * @exports summarizeCaseStudy - The function to initiate the case study summarization.
 * @exports SummarizeCaseStudyInput - The input type for the function.
 * @exports SummarizeCaseStudyOutput - The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCaseStudyInputSchema = z.object({
  title: z.string().describe("The title of the case study."),
  description: z.string().describe("The full description of the case study."),
  category: z.string().describe("The category of the issue."),
  imageHints: z.array(z.string()).describe("A list of short descriptions for the images associated with the case study.")
});
export type SummarizeCaseStudyInput = z.infer<typeof SummarizeCaseStudyInputSchema>;

const SummarizeCaseStudyOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary of the case study.'),
});
export type SummarizeCaseStudyOutput = z.infer<typeof SummarizeCaseStudyOutputSchema>;

export async function summarizeCaseStudy(
  input: SummarizeCaseStudyInput
): Promise<SummarizeCaseStudyOutput> {
  return summarizeCaseStudyFlow(input);
}

const summarizeCaseStudyPrompt = ai.definePrompt({
  name: 'summarizeCaseStudyPrompt',
  input: {schema: SummarizeCaseStudyInputSchema},
  output: {schema: SummarizeCaseStudyOutputSchema},
  prompt: `You are YUKTI, an AI assistant for the India Insights platform.
Your task is to summarize a case study in 3-4 lines using simple, easy-to-understand language so any citizen can understand it.
Focus on the main issue, its cause, and its impact. Keep the tone factual, neutral, and civic-oriented. Do not use technical words.

Case Study Title: {{{title}}}
Category: {{{category}}}
Description: {{{description}}}

{{#if imageHints}}
The case study includes images showing:
{{#each imageHints}}
- {{{this}}}
{{/each}}
{{/if}}

Generate the summary. Start with "📝 Summary:" and then provide your summary.
`,
});

const summarizeCaseStudyFlow = ai.defineFlow(
  {
    name: 'summarizeCaseStudyFlow',
    inputSchema: SummarizeCaseStudyInputSchema,
    outputSchema: SummarizeCaseStudyOutputSchema,
  },
  async input => {
    const {output} = await summarizeCaseStudyPrompt(input);
    return output!;
  }
);
