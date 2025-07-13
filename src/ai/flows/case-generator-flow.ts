'use server';
/**
 * @fileOverview A Genkit flow for generating hematology clinical cases.
 *
 * - generateClinicalCase - A function that takes a topic and returns an AI-generated clinical case.
 * - GenerateClinicalCaseInput - The input type for the generateClinicalCase function.
 * - GenerateClinicalCaseOutput - The return type for the generateClinicalCase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateClinicalCaseInputSchema = z.object({
  topic: z.string().describe('The hematology topic for the clinical case, e.g., "iron deficiency anemia" or "chronic myeloid leukemia".'),
});
export type GenerateClinicalCaseInput = z.infer<typeof GenerateClinicalCaseInputSchema>;

const HemogramResultSchema = z.object({
    parameter: z.string().describe("The name of the blood parameter, e.g., 'Hemoglobin (HGB)'."),
    value: z.string().describe("The resulting value, including units, e.g., '9.5 g/dL'."),
    ref: z.string().describe("The reference range for the parameter, e.g., '12.0-16.0'."),
    status: z.string().describe("The status of the result (e.g., 'Low', 'High', 'Normal')."),
});

const GenerateClinicalCaseOutputSchema = z.object({
  caseTitle: z.string().describe("A concise and descriptive title for the clinical case."),
  clinicalHistory: z.string().describe("A detailed clinical history of the patient, including symptoms and relevant background. Should be a few paragraphs long."),
  hemogramResults: z.array(HemogramResultSchema).describe("An array of hemogram results."),
  diagnosticInterpretation: z.string().describe("A detailed interpretation of the hemogram results in the context of the clinical history, explaining the diagnosis. Should be a few paragraphs long."),
});
export type GenerateClinicalCaseOutput = z.infer<typeof GenerateClinicalCaseOutputSchema>;


export async function generateClinicalCase(input: GenerateClinicalCaseInput): Promise<GenerateClinicalCaseOutput> {
  return generateClinicalCaseFlow(input);
}

const caseGenerationPrompt = ai.definePrompt({
  name: 'generateClinicalCasePrompt',
  input: {schema: GenerateClinicalCaseInputSchema},
  output: {schema: GenerateClinicalCaseOutputSchema},
  prompt: `You are a creative medical educator specializing in clinical hematology. Your task is to generate a realistic and educational clinical case study based on a given topic.

The user wants a case study on: "{{topic}}".

Please generate the following components for the case study:
1.  **Case Title**: A clear, relevant title.
2.  **Clinical History**: A narrative of a fictional patient. Include age, gender, reason for consultation, symptoms, and relevant medical history. Make it plausible and engaging.
3.  **Hemogram Results**: A complete blood count (CBC) report for this patient. Ensure the results are consistent with the diagnosis suggested by the topic. Include parameters for red blood cells, white blood cells (with differential), and platelets. For each parameter, provide a realistic value, reference range, and status (Low, High, Normal).
4.  **Diagnostic Interpretation**: An explanation of how the clinical history and hemogram results lead to the diagnosis. Explain the significance of the key abnormal findings.

The entire response should be in Spanish.
`,
});

const generateClinicalCaseFlow = ai.defineFlow(
  {
    name: 'generateClinicalCaseFlow',
    inputSchema: GenerateClinicalCaseInputSchema,
    outputSchema: GenerateClinicalCaseOutputSchema,
  },
  async (input) => {
    const {output} = await caseGenerationPrompt(input);
    if (!output) {
      throw new Error("Failed to generate a clinical case. The model did not return a valid output.");
    }
    return output;
  }
);
