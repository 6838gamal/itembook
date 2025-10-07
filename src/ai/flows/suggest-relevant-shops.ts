'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant shops to a buyer based on their location and past interactions.
 *
 * - suggestRelevantShops - An async function that takes a buyer's location and past interactions as input and returns a list of recommended shops.
 * - SuggestRelevantShopsInput - The input type for the suggestRelevantShops function.
 * - SuggestRelevantShopsOutput - The output type for the suggestRelevantShops function, which is a list of shop names.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantShopsInputSchema = z.object({
  buyerLocation: z
    .string()
    .describe('The current location of the buyer (e.g., city, state).'),
  pastInteractions: z
    .string()
    .describe(
      'A summary of the buyer\'s past interactions with shops, including categories, items purchased, and frequency.'
    ),
});
export type SuggestRelevantShopsInput = z.infer<typeof SuggestRelevantShopsInputSchema>;

const SuggestRelevantShopsOutputSchema = z.object({
  suggestedShops: z
    .array(z.string())
    .describe('A list of shop names that are relevant to the buyer.'),
});
export type SuggestRelevantShopsOutput = z.infer<typeof SuggestRelevantShopsOutputSchema>;

export async function suggestRelevantShops(
  input: SuggestRelevantShopsInput
): Promise<SuggestRelevantShopsOutput> {
  return suggestRelevantShopsFlow(input);
}

const suggestRelevantShopsPrompt = ai.definePrompt({
  name: 'suggestRelevantShopsPrompt',
  input: {schema: SuggestRelevantShopsInputSchema},
  output: {schema: SuggestRelevantShopsOutputSchema},
  prompt: `You are a shop recommendation expert. Given the buyer's current location and a summary of their past interactions with shops, you will provide a list of shop names that are most relevant to them.

Buyer Location: {{{buyerLocation}}}
Past Interactions: {{{pastInteractions}}}

Based on this information, suggest a list of relevant shop names:
`,
});

const suggestRelevantShopsFlow = ai.defineFlow(
  {
    name: 'suggestRelevantShopsFlow',
    inputSchema: SuggestRelevantShopsInputSchema,
    outputSchema: SuggestRelevantShopsOutputSchema,
  },
  async input => {
    const {output} = await suggestRelevantShopsPrompt(input);
    return output!;
  }
);
