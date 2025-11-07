
'use server';

/**
 * @fileOverview An AI flow to analyze an image of a civic issue and suggest details.
 *
 * This file defines a Genkit flow that takes an image and returns a suggested
 * title, description, and category for the issue depicted. It can also accept
 * an optional text description (e.g., from voice input) to refine its analysis.
 *
 * @exports analyzeIssueImage - The function to initiate the image analysis.
 * @exports AnalyzeIssueImageInput - The input type for the function.
 * @exports AnalyzeIssueImageOutput - The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeIssueImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().optional().describe('An optional user-provided description of the issue (e.g., from voice).'),
});
export type AnalyzeIssueImageInput = z.infer<typeof AnalyzeIssueImageInputSchema>;

const AnalyzeIssueImageOutputSchema = z.object({
  title: z.string().describe('A short, descriptive title for the issue.'),
  description: z.string().describe('A detailed description of the issue shown in the image.'),
  category: z.enum(['Roads', 'Waste', 'Water', 'Electricity', 'Other']).describe('The most relevant category for the issue.'),
});
export type AnalyzeIssueImageOutput = z.infer<typeof AnalyzeIssueImageOutputSchema>;

export async function analyzeIssueImage(
  input: AnalyzeIssueImageInput
): Promise<AnalyzeIssueImageOutput> {
  return analyzeIssueImageFlow(input);
}

const analyzeIssueImagePrompt = ai.definePrompt({
  name: 'analyzeIssueImagePrompt',
  input: {schema: AnalyzeIssueImageInputSchema},
  output: {schema: AnalyzeIssueImageOutputSchema},
  prompt: `You are an AI assistant for the INDIA INSIGHTS platform. Your task is to analyze an image of a civic issue and provide a structured response.

  A user may also provide a voice description. Use the user's description as the primary source of truth if it exists.

  User-provided description (if any): {{{description}}}
  Image: {{media url=imageDataUri}}

  Based on all available information (preferring the user's text if provided), identify the main problem and generate:
  1.  A concise title (e.g., "Large Pothole on Street", "Overflowing Garbage Bin").
  2.  A detailed descriptive summary of what you see in the image and what the user described.
  3.  The most appropriate category from the following options: 'Roads', 'Waste', 'Water', 'Electricity', 'Other'.
  
  Return a valid JSON object matching the defined output schema.`,
});

const analyzeIssueImageFlow = ai.defineFlow(
  {
    name: 'analyzeIssueImageFlow',
    inputSchema: AnalyzeIssueImageInputSchema,
    outputSchema: AnalyzeIssueImageOutputSchema,
  },
  async input => {
    const {output} = await analyzeIssueImagePrompt(input);
    return output!;
  }
);
