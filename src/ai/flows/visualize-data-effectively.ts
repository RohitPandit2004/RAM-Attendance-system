// This is an AI-powered function to suggest effective data visualizations.

'use server';

/**
 * @fileOverview Suggests effective data visualizations based on the input data.
 *
 * - visualizeDataEffectively - A function that suggests data visualizations.
 * - VisualizeDataEffectivelyInput - The input type for the visualizeDataEffectively function.
 * - VisualizeDataEffectivelyOutput - The return type for the visualizeDataEffectively function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizeDataEffectivelyInputSchema = z.object({
  dataDescription: z
    .string()
    .describe('A description of the data to be visualized.'),
  dataType: z
    .string()
    .describe(
      'The type of data (e.g., numerical, categorical, time series).' + 
      ' If a choice is possible, restrict to: numerical, categorical, time series.'
    ),
  dataContext: z
    .string()
    .describe(
      'Contextual information about the data and its intended use.'
    ),
});
export type VisualizeDataEffectivelyInput = z.infer<
  typeof VisualizeDataEffectivelyInputSchema
>;

const VisualizeDataEffectivelyOutputSchema = z.object({
  visualizationSuggestions: z
    .array(z.string())
    .describe(
      'An array of suggested data visualization types (e.g., bar chart, line graph, pie chart).' + 
      ' Each suggestion should be a string describing the visualization and why it is appropriate for the data.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI agents reasoning for the suggested visualizations based on the data description, type, and context.'
    ),
});
export type VisualizeDataEffectivelyOutput = z.infer<
  typeof VisualizeDataEffectivelyOutputSchema
>;

export async function visualizeDataEffectively(
  input: VisualizeDataEffectivelyInput
): Promise<VisualizeDataEffectivelyOutput> {
  return visualizeDataEffectivelyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualizeDataEffectivelyPrompt',
  input: {schema: VisualizeDataEffectivelyInputSchema},
  output: {schema: VisualizeDataEffectivelyOutputSchema},
  prompt: `You are an expert data visualization specialist.

  Based on the description, type, and context of the data, suggest the most effective data visualizations to quickly understand trends and insights.

  Data Description: {{{dataDescription}}}
  Data Type: {{{dataType}}}
  Data Context: {{{dataContext}}}

  Respond with visualization suggestions and the reasoning behind them. Focus on clarity, accuracy, and relevance to the data's purpose.`,
});

const visualizeDataEffectivelyFlow = ai.defineFlow(
  {
    name: 'visualizeDataEffectivelyFlow',
    inputSchema: VisualizeDataEffectivelyInputSchema,
    outputSchema: VisualizeDataEffectivelyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
