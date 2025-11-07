'use server';

/**
 * @fileOverview A Genkit flow to summarize case studies.
 * This flow takes a case study's title and description and returns a short,
 * easy-to-understand summary suitable for the general public, along with
 * an impact analysis and recommendations.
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
  status: z.string().describe("The current status of the case (e.g., Under Review, Solved)."),
  imageHints: z.array(z.string()).describe("A list of short descriptions for the images associated with the case study.")
});
export type SummarizeCaseStudyInput = z.infer<typeof SummarizeCaseStudyInputSchema>;

const SummarizeCaseStudyOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary of the case study.'),
  impactLevel: z.enum(["High", "Moderate", "Low"]).describe("The AI-analyzed impact level of the issue."),
  recommendation: z.string().describe("The AI-generated recommendation for solving the issue."),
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
Your task is to analyze a case study and provide a clear, multi-part overview for a citizen.

**Instructions:**

1.  **Summarize the Issue:**
    *   Read the case data: Title, Category, Description, and Status.
    *   Write a 3-4 line summary in simple, easy-to-understand language. Focus on the main issue, its cause, and its impact.
    *   If images are mentioned, incorporate their descriptions naturally (e.g., "The attached photos show...").
    *   Keep the tone factual, neutral, and civic-oriented. Do not use technical words.
    *   This will be the value for the 'summary' field.

2.  **Analyze Impact:**
    *   Based on the description, category, and potential effect on citizens, determine the impact level.
    *   Assign one of the following labels to the 'impactLevel' field: "High", "Moderate", or "Low".

3.  **Generate a Recommendation:**
    *   Provide a short, practical suggestion on how the issue could be addressed or what the next steps might be.
    *   This will be the value for the 'recommendation' field.

**Case Study Data:**

*   **Title:** {{{title}}}
*   **Category:** {{{category}}}
*   **Status:** {{{status}}}
*   **Description:** {{{description}}}
*   **Image Hints:**
    {{#if imageHints}}
      {{#each imageHints}}
      - {{{this}}}
      {{/each}}
    {{else}}
      No images provided.
    {{/if}}

Generate the full analysis based on these instructions.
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
