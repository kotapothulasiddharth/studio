'use server';

/**
 * @fileOverview Duplicate issue detection flow.
 *
 * This file defines a Genkit flow to detect duplicate issue reports based on
 * location and description, preventing ranking system abuse.
 *
 * @exports detectDuplicateIssues - The function to initiate the duplicate detection flow.
 * @exports DetectDuplicateIssuesInput - The input type for the detectDuplicateIssues function.
 * @exports DetectDuplicateIssuesOutput - The output type for the detectDuplicateIssues function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDuplicateIssuesInputSchema = z.object({
  location: z.string().describe('The geolocation of the reported issue.'),
  description: z.string().describe('The description of the reported issue.'),
});
export type DetectDuplicateIssuesInput = z.infer<typeof DetectDuplicateIssuesInputSchema>;

const DetectDuplicateIssuesOutputSchema = z.object({
  isDuplicate: z.boolean().describe('Whether the reported issue is a duplicate of an existing issue.'),
  confidence: z.number().describe('The confidence level of the duplicate detection (0 to 1).'),
});
export type DetectDuplicateIssuesOutput = z.infer<typeof DetectDuplicateIssuesOutputSchema>;

export async function detectDuplicateIssues(
  input: DetectDuplicateIssuesInput
): Promise<DetectDuplicateIssuesOutput> {
  return detectDuplicateIssuesFlow(input);
}

const detectDuplicateIssuesPrompt = ai.definePrompt({
  name: 'detectDuplicateIssuesPrompt',
  input: {schema: DetectDuplicateIssuesInputSchema},
  output: {schema: DetectDuplicateIssuesOutputSchema},
  prompt: `You are an AI assistant designed to detect duplicate issue reports.

  Given the following issue report details, determine if it is a duplicate of an existing issue.

  Location: {{{location}}}
  Description: {{{description}}}

  Consider both the location and description when determining if the issue is a duplicate.

  Return a JSON object with the following fields:
  - isDuplicate: true if the issue is a duplicate, false otherwise.
  - confidence: A number between 0 and 1 indicating the confidence level of the duplicate detection.
`,
});

const detectDuplicateIssuesFlow = ai.defineFlow(
  {
    name: 'detectDuplicateIssuesFlow',
    inputSchema: DetectDuplicateIssuesInputSchema,
    outputSchema: DetectDuplicateIssuesOutputSchema,
  },
  async input => {
    const {output} = await detectDuplicateIssuesPrompt(input);
    return output!;
  }
);
