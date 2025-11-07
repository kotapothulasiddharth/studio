'use server';

/**
 * @fileOverview Duplicate issue detection flow.
 *
 * This file defines a Genkit tool to detect duplicate issue reports based on
 * location and description, preventing ranking system abuse.
 *
 * @exports detectDuplicateIssuesTool - The tool for duplicate detection.
 * @exports DetectDuplicateIssuesInput - The input type for the tool.
 * @exports DetectDuplicateIssuesOutput - The output type for the tool.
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


export const detectDuplicateIssuesTool = ai.defineTool(
  {
    name: 'detectDuplicateIssuesTool',
    description: 'Detects if a new civic issue report is a potential duplicate of an existing one based on its location and description.',
    inputSchema: DetectDuplicateIssuesInputSchema,
    outputSchema: DetectDuplicateIssuesOutputSchema,
  },
  async (input) => {
    // In a real implementation, this would query a vector database
    // to find similar existing issues. For now, we simulate this.
    console.log(`Checking for duplicates near ${input.location}`);
    
    // Simulate a call to a prompt or model
    const {output} = await ai.generate({
        prompt: `You are an AI assistant designed to detect duplicate issue reports.

        Given the following issue report details, determine if it is a duplicate of an existing issue.

        Location: ${input.location}
        Description: ${input.description}

        Consider both the location and description when determining if the issue is a duplicate. Acknowledge that you are a simulation and that in a real scenario you would be looking up a vector database.

        Return a JSON object with the following fields:
        - isDuplicate: true if the issue is a duplicate, false otherwise.
        - confidence: A number between 0 and 1 indicating the confidence level of the duplicate detection.
      `,
      output: {
        schema: DetectDuplicateIssuesOutputSchema,
      },
      model: 'googleai/gemini-2.5-flash',
    });

    return output!;
  }
);
