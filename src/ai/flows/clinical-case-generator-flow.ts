'use server';
/**
 * @fileOverview A Genkit flow for generating entire clinical cases based on a user prompt.
 *
 * - generateClinicalCase - A function that takes a user's topic and returns a fully-formed clinical case object.
 * - GenerateCaseInput - The input type for the generateClinicalCase function.
 * - GenerateCaseOutput - The return type for the generateClinicalCase function, matching the ClinicalCase interface.
 */

import {ai} from '@/ai/genkit';
import type {ClinicalCase} from '@/content/clinical-cases';
import {z} from 'genkit';

const GenerateCaseInputSchema = z.object({
  topic: z.string().describe('The topic or condition for the clinical case, e.g., "iron deficiency anemia" or "bacterial infection".'),
});
export type GenerateCaseInput = z.infer<typeof GenerateCaseInputSchema>;


const CaseQuestionSchema = z.object({
  id: z.string().describe('A unique identifier for the question (e.g., "case-gen-q1").'),
  question: z.string().describe('The text of the question.'),
  options: z.array(z.string()).describe('An array of 4-5 multiple-choice options.'),
  correctAnswer: z.string().describe('The exact string of the correct option.'),
  explanation: z.string().describe('A brief explanation of why the answer is correct.'),
});

const ClinicalCaseSchema = z.object({
  id: z.string().describe('A unique identifier for the case (e.g., "case-gen-1").'),
  caseTitle: z.string().describe('A concise and descriptive title for the case.'),
  clinicalHistory: z.string().describe('A detailed clinical history of the patient.'),
  hemogramResults: z.array(z.object({
    parameter: z.string().describe('The name of the hemogram parameter (e.g., "Hemoglobina (HGB)").'),
    value: z.string().describe('The resulting value with its units (e.g., "8.2 g/dL").'),
    ref: z.string().describe('The reference range for the parameter (e.g., "12.0-15.0").'),
    status: z.string().describe('The status of the value (Bajo, Normal, Alto).'),
  })).describe('An array of hemogram results.'),
  diagnosticInterpretation: z.string().describe('A detailed diagnostic interpretation of the case.'),
  questions: z.array(CaseQuestionSchema).min(5).max(10).describe('An array of 5 to 10 multiple-choice questions related to the case.'),
});

export type GenerateCaseOutput = z.infer<typeof ClinicalCaseSchema>;


export async function generateClinicalCase(input: GenerateCaseInput): Promise<GenerateCaseOutput> {
  return generateCaseFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateClinicalCasePrompt',
  input: {schema: GenerateCaseInputSchema},
  output: {schema: ClinicalCaseSchema},
  prompt: `You are a hematology expert and medical educator. Your task is to generate a complete, realistic, and educational clinical case for the HematoGO application based on a given topic. The case must be in Spanish.

The generated case must follow the provided JSON schema precisely.

Topic: "{{topic}}"

Instructions:
1.  **id**: Generate a unique ID, like "case-gen-{{@timestamp}}".
2.  **caseTitle**: Create a clear title in Spanish that reflects the case's diagnosis.
3.  **clinicalHistory**: Write a detailed patient history, including age, gender, symptoms, and relevant background.
4.  **hemogramResults**: Provide realistic blood count results. Ensure the values are consistent with the diagnosis. Include RBC, HGB, HCT, VCM, HCM, CHCM, RDW, WBC, and PLT at a minimum. Add other relevant parameters if applicable (e.g., reticulocytes, differential count). The status (Bajo, Normal, Alto) must correctly reflect the value compared to the reference range.
5.  **diagnosticInterpretation**: Write a comprehensive interpretation that explains how the clinical history and lab results lead to the diagnosis.
6.  **questions**: Create between 5 and 10 relevant multiple-choice questions that test understanding of the case. The questions should cover pathophysiology, lab interpretation, and clinical reasoning. Each question must have a correct answer and a clear explanation.

Generate a high-quality, coherent, and educational case. The data should be medically sound and useful for a medical student or professional.
`,
});

const generateCaseFlow = ai.defineFlow(
  {
    name: 'generateCaseFlow',
    inputSchema: GenerateCaseInputSchema,
    outputSchema: ClinicalCaseSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate a clinical case from the AI model.");
    }
    return output;
  }
);
