'use server';
/**
 * @fileOverview This file defines a Genkit flow for assessing a user's mental state
 * based on a 20-question survey. It analyzes the responses to determine
 * a risk level (Normal, Stress, Depression, High Risk) and provides a breakdown
 * of pressure categories.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema for the Flow
const AiMentalStateAssessmentInputSchema = z.object({
  answers: z.array(z.number().min(0).max(4)).length(20).describe('An array of 20 answers to the mental state survey, each rated from 0 (Never) to 4 (Always).'),
});
export type AiMentalStateAssessmentInput = z.infer<typeof AiMentalStateAssessmentInputSchema>;

// Input Schema for the Prompt (Internal)
const PromptInputSchema = z.object({
  answersWithQuestions: z.string().describe('A formatted string containing questions and their respective answers.'),
});

// Output Schema
const AiMentalStateAssessmentOutputSchema = z.object({
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).describe('The assessed mental state risk level based on the survey.'),
  pressureCategories: z.record(z.string(), z.number().min(0).max(100)).describe('A breakdown of mental pressure categories and their intensity scores (0-100).'),
  summary: z.string().describe('A summary of the mental state assessment and the reasoning behind the assigned risk level.'),
});
export type AiMentalStateAssessmentOutput = z.infer<typeof AiMentalStateAssessmentOutputSchema>;

// Wrapper function
export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  return aiMentalStateAssessmentFlow(input);
}

const questions = [
  'Do you feel stressed most days?', // 1 - Stress
  'Do you find it difficult to relax even when you have free time?', // 2 - Anxiety/Stress
  'Lately, have you been feeling emotionally tired or drained?', // 3 - Depression/Stress
  'Do you struggle to focus on your studies or work tasks?', // 4 - Focus/Stress
  'Do your responsibilities ever feel overwhelming to you?', // 5 - Stress
  'Do you worry a lot about your future?', // 6 - Anxiety
  'Have you been having trouble sleeping recently?', // 7 - Health
  'Even after resting, do you still feel tired?', // 8 - Health/Depression
  'Have you lost interest in things that once made you happy?', // 9 - Depression
  'Do you sometimes feel lonely even when people are around you?', // 10 - Depression
  'Do you feel pressure from family, studies, or work?', // 11 - Stress
  'Do you feel anxious without clearly knowing why?', // 12 - Anxiety
  'Do you often overthink small problems?', // 13 - Anxiety
  'Do you get irritated or frustrated easily?', // 14 - Stress/Depression
  'Do you compare yourself with others frequently?', // 15 - Social/Depression
  'Do you use your phone or social media to escape from stress?', // 16 - Digital Behavior
  'Has stress started affecting your physical health (like headaches or body pain)?', // 17 - Health
  'Do you feel like you don’t have enough support from others?', // 18 - Social Support
  'Do you feel hopeless about improving your situation?', // 19 - Depression/High Risk
  'When problems arise, do you feel like giving up?', // 20 - Depression/High Risk
];

// Prompt Definition
const mentalStateAssessmentPrompt = ai.definePrompt({
  name: 'mentalStateAssessmentPrompt',
  input: { schema: PromptInputSchema },
  output: { schema: AiMentalStateAssessmentOutputSchema },
  prompt: `You are an AI assistant for Zenova Solution Activities.
Your task is to analyze a user's responses to a 20-question survey and determine their mental state risk level.

You MUST assign one of the following risk levels:
- **Normal**: Low scores across all categories. The user seems to be managing well.
- **Stress**: Elevated scores primarily in Stress and Anxiety related questions (Q1, Q2, Q4, Q5, Q11, Q13).
- **Depression**: High scores in questions related to loss of interest, loneliness, and persistent tiredness (Q3, Q8, Q9, Q10, Q14, Q15).
- **High Risk**: Critically high scores, especially in questions indicating hopelessness or a desire to give up (Q19, Q20).

The user's answers are provided as a list:
{{{answersWithQuestions}}}

Analyze the answers and calculate intensity scores (0-100%) for:
- Stress & Pressure
- Anxiety
- Depression/Emotional Health
- Sleep & Physical Health
- Social Support
- Focus & Digital Behavior
- Hopelessness

Provide a concise, empathetic summary of your assessment, explaining why you chose the specific risk level.`,
});

// Flow Definition
const aiMentalStateAssessmentFlow = ai.defineFlow(
  {
    name: 'aiMentalStateAssessmentFlow',
    inputSchema: AiMentalStateAssessmentInputSchema,
    outputSchema: AiMentalStateAssessmentOutputSchema,
  },
  async (input) => {
    const answersWithQuestions = input.answers.map((answer, index) => {
      const questionText = questions[index];
      const answerLabel = ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'][answer];
      return `Q${index + 1}: ${questionText} - Answer: ${answerLabel} (${answer})`;
    }).join('\n');

    const { output } = await mentalStateAssessmentPrompt({ answersWithQuestions });
    if (!output) {
      throw new Error('Failed to get mental state assessment from the prompt.');
    }
    return output;
  }
);
