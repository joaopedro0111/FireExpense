'use server';

/**
 * @fileOverview Expense summary generation flow.
 *
 * This file defines a Genkit flow to automatically generate a summary of user expenses for a given period.
 * It leverages a prompt to extract key trends and insights from the expense data, providing users with a quick understanding of their spending patterns.
 *
 * @exports generateExpenseSummary - An async function that triggers the expense summary generation flow.
 * @exports GenerateExpenseSummaryInput - The input type for the generateExpenseSummary function.
 * @exports GenerateExpenseSummaryOutput - The output type for the generateExpenseSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExpenseSummaryInputSchema = z.object({
  period: z
    .string()
    .describe(
      'The period for which to generate the expense summary (e.g., daily, weekly, monthly, custom).' // Changed to be a string
    ),
  expensesData: z
    .string()
    .describe(
      'A stringified JSON array of expenses, each expense having date, value, supplier and expense code.  Must be parseable by JSON.parse.'
    ),
  visualizationTypeSuggestion: z.string().optional().describe('Optional suggestion for what visualization type is best for the data')
});
export type GenerateExpenseSummaryInput = z.infer<typeof GenerateExpenseSummaryInputSchema>;

const GenerateExpenseSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A detailed summary of the expenses for the given period.'),
});
export type GenerateExpenseSummaryOutput = z.infer<typeof GenerateExpenseSummaryOutputSchema>;

export async function generateExpenseSummary(input: GenerateExpenseSummaryInput): Promise<GenerateExpenseSummaryOutput> {
  return generateExpenseSummaryFlow(input);
}

const generateExpenseSummaryPrompt = ai.definePrompt({
  name: 'generateExpenseSummaryPrompt',
  input: {schema: GenerateExpenseSummaryInputSchema},
  output: {schema: GenerateExpenseSummaryOutputSchema},
  prompt: `You are an AI assistant that generates expense summaries based on provided data.

  Analyze the provided expense data and generate a concise summary highlighting key trends, total spending, and spending patterns.
  Pay specific attention to any visualization type suggestions provided, and incorporate those into your analysis.

  Period: {{{period}}}
  Expense Data: {{{expensesData}}}

  Visualization Type Suggestion: {{{visualizationTypeSuggestion}}}

  Summary:
  `,
});

const generateExpenseSummaryFlow = ai.defineFlow(
  {
    name: 'generateExpenseSummaryFlow',
    inputSchema: GenerateExpenseSummaryInputSchema,
    outputSchema: GenerateExpenseSummaryOutputSchema,
  },
  async input => {
    try {
      JSON.parse(input.expensesData);
    } catch (e) {
      throw new Error('expensesData is not a valid JSON string.');
    }
    const {output} = await generateExpenseSummaryPrompt(input);
    return output!;
  }
);
