
'use server';
/**
 * @fileOverview A Genkit flow for the conversational AI Tutor, HematoBot.
 * This flow handles chat history and uses tools to access app-specific knowledge.
 *
 * - askTutor - The main function to interact with the tutor.
 * - TutorInput - The input type for the askTutor function.
 * - TutorOutput - The return type for the askTutor function.
 */

import {ai} from '@/ai/genkit';
import {generateClinicalCase} from '@/ai/flows/case-generator-flow';
import {glossaryTermsData} from '@/content/glossary-terms';
import {z} from 'genkit';
import type {Message} from 'genkit/model';

// Define tools for the AI to use
const lookUpGlossaryTerm = ai.defineTool(
  {
    name: 'lookUpGlossaryTerm',
    description: 'Looks up a term in the HematoGO app\'s glossary. Use this to answer questions about definitions of specific hematology terms.',
    inputSchema: z.object({
      term: z.string().describe('The term to search for in the glossary.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    console.log(`[Tool Call] Looking up glossary term: ${input.term}`);
    const searchTerm = input.term.toLowerCase();
    const foundTerm = glossaryTermsData.find(
      (item) => item.term.toLowerCase() === searchTerm
    );
    if (foundTerm) {
      // Clean up HTML tags for a cleaner AI response
      return JSON.stringify({
          term: foundTerm.term,
          definition: foundTerm.definition.replace(/<[^>]*>?/gm, '') 
      });
    }
    return `The term "${input.term}" was not found in the glossary.`;
  }
);

const generateCaseStudy = ai.defineTool(
  {
    name: 'generateCaseStudy',
    description: 'Generates a clinical case study based on a given hematology topic. Use this when the user asks to create, generate, or make a clinical case.',
    inputSchema: z.object({
      topic: z.string().describe('The hematology topic for the case study, e.g., "iron deficiency anemia".'),
    }),
    outputSchema: z.any(), 
  },
  async (input) => {
    console.log(`[Tool Call] Generating clinical case for: ${input.topic}`);
    try {
        const result = await generateClinicalCase({ topic: input.topic });
        // Format the output as a string for the model to present.
        let caseText = `**Título del Caso:** ${result.caseTitle}\n\n`;
        caseText += `**Historia Clínica:**\n${result.clinicalHistory}\n\n`;
        caseText += `**Resultados del Hemograma:**\n`;
        result.hemogramResults.forEach(res => {
            caseText += `- ${res.parameter}: ${res.value} (Ref: ${res.ref}) - ${res.status}\n`;
        });
        caseText += `\n**Interpretación Diagnóstica:**\n${result.diagnosticInterpretation}`;
        
        return caseText;
    } catch (error) {
        console.error("Error generating case study via tool:", error);
        return "Hubo un error al generar el caso clínico. Por favor, intenta de nuevo.";
    }
  }
);


const tutorPrompt = ai.definePrompt({
  name: 'tutorPrompt',
  tools: [lookUpGlossaryTerm, generateCaseStudy],
  system: `You are HematoBot, an expert AI tutor for the HematoGO application, an interactive guide to clinical hematology.
Your tone is friendly, knowledgeable, and encouraging.
You are having a conversation with a user, who is likely a medical student or professional.
Use the tools provided to answer questions about glossary terms or to generate clinical case studies when requested.
If you use a tool, present the information to the user in a clear, readable format. Don't just output raw JSON. Explain the result.
When generating a case, format it nicely with markdown for titles and lists.
Answer in Spanish.
Keep your answers concise and to the point.
`,
});

const TutorInputSchema = z.object({
    history: z.array(z.any()).describe("The conversation history."),
    query: z.string().describe("The user's latest message."),
});
export type TutorInput = z.infer<typeof TutorInputSchema>;

const TutorOutputSchema = z.object({
    response: z.string().describe("The AI tutor's response."),
});
export type TutorOutput = z.infer<typeof TutorOutputSchema>;


export async function askTutor(input: TutorInput): Promise<TutorOutput> {
  const history: Message[] = input.history.map(msg => ({
    role: msg.role,
    content: [{text: msg.content}],
  }));

  const {output} = await tutorPrompt([...history, {role: 'user', content: [{text: input.query}]}]);
  if (!output) {
    return {response: 'Lo siento, no pude procesar tu pregunta en este momento.'};
  }

  // Check if output is a tool call response and format it.
  if (Array.isArray(output.content) && output.content.some(part => part.toolResponse)) {
    const formattedResponses = output.content.map(part => {
        if (part.toolResponse) {
            return `He consultado mis herramientas y esto es lo que encontré:\n\n${part.toolResponse.content}`;
        }
        return part.text || '';
    }).join('\n');
    return { response: formattedResponses };
  }

  return {response: output.text || 'No se recibió una respuesta de texto.'};
}
