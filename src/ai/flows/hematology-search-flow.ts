
'use server';
/**
 * @fileOverview A Genkit flow for performing AI-powered searches on hematology topics.
 *
 * - hematologySearch - A function that takes a user query and returns an AI-generated response.
 * - HematologySearchInput - The input type for the hematologySearch function.
 * - HematologySearchOutput - The return type for the hematologySearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HematologySearchInputSchema = z.object({
  query: z.string().describe('The user\'s search query related to hematology.'),
});
export type HematologySearchInput = z.infer<typeof HematologySearchInputSchema>;

const HematologySearchOutputSchema = z.object({
  response: z.string().describe('The AI-generated answer to the hematology query.'),
});
export type HematologySearchOutput = z.infer<typeof HematologySearchOutputSchema>;

export async function hematologySearch(input: HematologySearchInput): Promise<HematologySearchOutput> {
  return hematologySearchFlow(input);
}

const searchPrompt = ai.definePrompt({
  name: 'hematologySearchPrompt',
  input: {schema: HematologySearchInputSchema},
  output: {schema: HematologySearchOutputSchema},
  prompt: `You are HematoBot, an expert AI assistant for the HematoGO application, an interactive guide to clinical hematology.
The user is searching for information related to: "{{query}}".

Please provide a helpful, concise, and informative answer based on this query, drawing from general hematology knowledge.
If appropriate, you can mention that the HematoGO app contains detailed thematic sections (covering topics like bioseguridad, hemograma, hematopoyesis, toma de muestras, etc.) and a glossary of terms where they might find more specific information.
Keep your response structured in a few paragraphs for readability. Do not use markdown for lists, just plain text paragraphs.
Focus on being informative and guiding the user.
Answer in Spanish.`,
});

const hematologySearchFlow = ai.defineFlow(
  {
    name: 'hematologySearchFlow',
    inputSchema: HematologySearchInputSchema,
    outputSchema: HematologySearchOutputSchema,
  },
  async (input) => {
    const {output} = await searchPrompt(input);
    if (!output) {
      return { response: "Lo siento, no pude generar una respuesta en este momento." };
    }
    return output;
  }
);
