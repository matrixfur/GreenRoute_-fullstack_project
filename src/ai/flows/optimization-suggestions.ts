'use server';

/**
 * @fileOverview Provides AI-powered optimization suggestions for logistics simulations.
 *
 * - getOptimizationSuggestions - A function that analyzes simulation results and suggests improvements.
 * - OptimizationSuggestionsInput - The input type for the getOptimizationSuggestions function.
 * - OptimizationSuggestionsOutput - The return type for the getOptimizationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizationSuggestionsInputSchema = z.object({
  simulationResults: z
    .string()
    .describe(
      'JSON string of the previous simulation results, including KPIs and per-order details.'
    ),
  companyRules: z.string().describe('Description of company rules for the simulation.'),
});
export type OptimizationSuggestionsInput = z.infer<typeof OptimizationSuggestionsInputSchema>;

const OptimizationSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-generated suggestions for optimizing future simulation runs, including optimal number of drivers and adjustments to delivery schedules.'
    ),
});
export type OptimizationSuggestionsOutput = z.infer<typeof OptimizationSuggestionsOutputSchema>;

export async function getOptimizationSuggestions(
  input: OptimizationSuggestionsInput
): Promise<OptimizationSuggestionsOutput> {
  return optimizationSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizationSuggestionsPrompt',
  input: {schema: OptimizationSuggestionsInputSchema},
  output: {schema: OptimizationSuggestionsOutputSchema},
  prompt: `You are an AI logistics expert. Analyze the following simulation results and suggest optimal adjustments to the number of drivers or delivery schedules to improve efficiency and reduce costs for future simulations.

Simulation Results:
{{{simulationResults}}}

Company Rules:
{{{companyRules}}}

Provide clear, actionable suggestions.`,
});

const optimizationSuggestionsFlow = ai.defineFlow(
  {
    name: 'optimizationSuggestionsFlow',
    inputSchema: OptimizationSuggestionsInputSchema,
    outputSchema: OptimizationSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
