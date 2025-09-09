'use server';
/**
 * @fileOverview Generates an AI-powered summary of student data for a given school.
 *
 * - summarizeStudentData - A function that generates the student data summary.
 * - SummarizeStudentDataInput - The input type for the summarizeStudentData function.
 * - SummarizeStudentDataOutput - The return type for the summarizeStudentData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeStudentDataInputSchema = z.object({
  schoolName: z.string().describe('The name of the school.'),
});
export type SummarizeStudentDataInput = z.infer<
  typeof SummarizeStudentDataInputSchema
>;

const SummarizeStudentDataOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise, data-driven summary of the student population, including gender distribution, caste groups, and academic trends.'
    ),
});
export type SummarizeStudentDataOutput = z.infer<
  typeof SummarizeStudentDataOutputSchema
>;

export async function summarizeStudentData(
  input: SummarizeStudentDataInput
): Promise<SummarizeStudentDataOutput> {
  return summarizeStudentDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeStudentDataPrompt',
  input: {schema: SummarizeStudentDataInputSchema},
  output: {schema: SummarizeStudentDataOutputSchema},
  prompt: `You are a data analyst for an education department. 
  
  Generate a brief, insightful summary about the student population for {{{schoolName}}}.
  
  Your summary should touch upon the following key areas based on mock data:
  1.  **Gender Distribution**: Mention the approximate ratio of male to female students.
  2.  **Social Groups**: Briefly describe the distribution across major social categories (e.g., SC, ST, OBC, General).
  3.  **Academic Trends**: Comment on the overall academic performance and any noticeable trends across different grades.
  
  Keep the summary concise and professional, suitable for a dashboard overview.
  Example: The student body at {{{schoolName}}} shows a balanced gender ratio. The majority of students belong to the OBC category, with significant representation from SC and General categories as well. Academically, there is a consistent upward trend in performance from lower to higher grades.`,
});

const summarizeStudentDataFlow = ai.defineFlow(
  {
    name: 'summarizeStudentDataFlow',
    inputSchema: SummarizeStudentDataInputSchema,
    outputSchema: SummarizeStudentDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
