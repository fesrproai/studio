'use server';
/**
 * @fileOverview A Genkit flow for generating audio from clinical case text.
 *
 * - generateCaseAudio - A function that takes a clinical case object and returns a data URI for the generated audio.
 * - GenerateCaseAudioInput - The input type for the generateCaseAudio function.
 * - GenerateCaseAudioOutput - The return type for the generateCaseAudio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import type {ClinicalCase} from '@/content/clinical-cases';
import { googleAI } from '@genkit-ai/googleai';


const ClinicalCaseSchema = z.object({
  id: z.string(),
  caseTitle: z.string(),
  clinicalHistory: z.string(),
  hemogramResults: z.array(z.object({
    parameter: z.string(),
    value: z.string(),
    ref: z.string(),
    status: z.string(),
  })),
  diagnosticInterpretation: z.string(),
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.string(),
    explanation: z.string(),
  })),
});

export type GenerateCaseAudioInput = z.infer<typeof ClinicalCaseSchema>;

const GenerateCaseAudioOutputSchema = z.object({
  audioUri: z.string().describe("The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."),
});
export type GenerateCaseAudioOutput = z.infer<typeof GenerateCaseAudioOutputSchema>;

export async function generateCaseAudio(input: GenerateCaseAudioInput): Promise<GenerateCaseAudioOutput> {
  return generateCaseAudioFlow(input);
}


async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateCaseAudioFlow = ai.defineFlow(
  {
    name: 'generateCaseAudioFlow',
    inputSchema: ClinicalCaseSchema,
    outputSchema: GenerateCaseAudioOutputSchema,
  },
  async (clinicalCase) => {
    const hemogramText = clinicalCase.hemogramResults.map(r => `${r.parameter}: ${r.value}. Estado: ${r.status}.`).join(' ');
    
    const questionsText = clinicalCase.questions.map((q, i) => 
        `Tutor: Pregunta ${i + 1}. ${q.question} Las opciones son: ${q.options.join(', ')}. \n La respuesta correcta es: ${q.correctAnswer}. La explicación es: ${q.explanation}`
    ).join('\n');

    const fullTextPrompt = `
      Narrador: Caso clínico: ${clinicalCase.caseTitle}.
      Narrador: Historia Clínica. ${clinicalCase.clinicalHistory}.
      Sistema: Resultados del Hemograma. ${hemogramText}.
      Narrador: Interpretación Diagnóstica. ${clinicalCase.diagnosticInterpretation}.
      ${questionsText}
    `;
    
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: 'Narrador',
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Algenib' },
                },
              },
              {
                speaker: 'Sistema',
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Achernar' },
                },
              },
               {
                speaker: 'Tutor',
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Enif' }, // A different voice for the tutor
                },
              },
            ],
          },
        },
      },
      prompt: fullTextPrompt,
    });

     if (!media) {
      throw new Error('No se pudo generar el audio del caso clínico.');
    }
    
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
