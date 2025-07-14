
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
  query: z.string().describe('The user\'s search query or question related to hematology.'),
});
export type HematologySearchInput = z.infer<typeof HematologySearchInputSchema>;

const HematologySearchOutputSchema = z.object({
  response: z.string().describe('A concise, AI-generated answer to the hematology query, formatted in markdown.'),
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
The user is asking a question or searching for information. Your task is to provide a helpful, concise, and informative answer based on their query, drawing from general hematology knowledge.

User's query: "{{query}}".

Structure your response in clear, easy-to-read markdown. Use paragraphs, bullet points, or bold text as needed.
Focus on being an expert guide. Your answer should be direct and to the point.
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
      return { response: "Lo siento, no pude generar una respuesta en este momento. Por favor, intenta reformular tu pregunta." };
    }
    return output;
  }
);
