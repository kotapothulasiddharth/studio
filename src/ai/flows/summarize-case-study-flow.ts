
'use server';

/**
 * @fileOverview A Genkit flow to summarize case studies.
 * This flow takes a detailed prompt about a case study and returns a
 * concise summary.
 *
 * @exports summarizeCaseStudy - The function to initiate the case study summarization.
 * @exports SummarizeCaseStudyInput - The input type for the function.
 * @exports SummarizeCaseStudyOutput - The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  SummarizeCaseStudyInput,
  SummarizeCaseStudyOutput,
} from '@/lib/types';

export async function summarizeCaseStudy(
  input: SummarizeCaseStudyInput
): Promise<SummarizeCaseStudyOutput> {
  return summarizeCaseStudyFlow(input);
}

const SummarizeCaseStudyInputSchema = z.object({
  prompt: z.string().describe("A detailed prompt containing all information about the case study to be summarized."),
});

const SummarizeCaseStudyOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary of the case study.'),
});

const summarizeCaseStudyPrompt = ai.definePrompt({
  name: 'summarizeCaseStudyPrompt',
  input: {schema: SummarizeCaseStudyInputSchema},
  output: {schema: SummarizeCaseStudyOutputSchema},
  prompt: `You are YUKTI, an AI Insight Analyst for the INDIA INSIGHTS platform.
Your task is to analyze the provided case study information and generate a concise, visually structured summary in 3-5 short paragraphs.

The summary should cover:
- Problem overview
- Impact on citizens
- Government response or existing schemes
- Suggested solutions or insights

Please bold important civic terms like "waste management", "municipal authority", etc.

Case Study Information:
{{{prompt}}}

Generate the summary based on these instructions.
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
