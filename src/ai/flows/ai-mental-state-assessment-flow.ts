'use server';
/**
 * @fileOverview This file defines a Genkit flow for assessing a user's mental state
 * based on a 20-question survey. It analyzes the responses to determine
 * a risk level (mild, moderate, high, or critical) and provides a breakdown
 * of pressure categories.
 *
 * - aiMentalStateAssessment - A function that handles the mental state assessment process.
 * - AiMentalStateAssessmentInput - The input type for the aiMentalStateAssessment function.
 * - AiMentalStateAssessmentOutput - The return type for the aiMentalStateAssessment function.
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
  riskLevel: z.enum(['mild', 'moderate', 'high', 'critical']).describe('The assessed mental state risk level based on the survey.'),
  pressureCategories: z.record(z.string(), z.number().min(0).max(100)).describe('A breakdown of mental pressure categories and their intensity scores (0-100), e.g., "Stress & Pressure": 75. Ensure category names exactly match "Stress & Pressure", "Anxiety", "Emotional Health", "Sleep & Physical Health", "Social Support", "Focus & Digital Behavior", "Hopelessness".'),
  summary: z.string().describe('A summary of the mental state assessment and the reasoning behind the assigned risk level.'),
});
export type AiMentalStateAssessmentOutput = z.infer<typeof AiMentalStateAssessmentOutputSchema>;

// Wrapper function
export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  return aiMentalStateAssessmentFlow(input);
}

const questions = [
  'Do you feel stressed most days?', // 1 - Stress & Pressure
  'Do you find it difficult to relax even when you have free time?', // 2 - Anxiety
  'Lately, have you been feeling emotionally tired or drained?', // 3 - Emotional Health
  'Do you struggle to focus on your studies or work tasks?', // 4 - Focus & Digital Behavior
  'Do your responsibilities ever feel overwhelming to you?', // 5 - Stress & Pressure
  'Do you worry a lot about your future?', // 6 - Anxiety
  'Have you been having trouble sleeping recently?', // 7 - Sleep & Physical Health
  'Even after resting, do you still feel tired?', // 8 - Sleep & Physical Health
  'Have you lost interest in things that once made you happy?', // 9 - Emotional Health
  'Do you sometimes feel lonely even when people are around you?', // 10 - Emotional Health
  'Do you feel pressure from family, studies, or work?', // 11 - Stress & Pressure
  'Do you feel anxious without clearly knowing why?', // 12 - Anxiety
  'Do you often overthink small problems?', // 13 - Anxiety
  'Do you get irritated or frustrated easily?', // 14 - Emotional Health
  'Do you compare yourself with others frequently?', // 15 - Emotional Health
  'Do you use your phone or social media to escape from stress?', // 16 - Focus & Digital Behavior
  'Has stress started affecting your physical health (like headaches or body pain)?', // 17 - Sleep & Physical Health
  'Do you feel like you don’t have enough support from others?', // 18 - Social Support
  'Do you feel hopeless about improving your situation?', // 19 - Hopelessness/Critical Risk
  'When problems arise, do you feel like giving up?', // 20 - Hopelessness/Critical Risk
];

// Prompt Definition
const mentalStateAssessmentPrompt = ai.definePrompt({
  name: 'mentalStateAssessmentPrompt',
  input: { schema: PromptInputSchema },
  output: { schema: AiMentalStateAssessmentOutputSchema },
  prompt: `You are an AI assistant for Zenova Solution Activities, specializing in mental well-being assessment.
Your task is to analyze a user's responses to a 20-question survey and determine their mental state risk level, categorized as 'mild', 'moderate', 'high', or 'critical'. You must also provide a percentage intensity score (0-100) for several pressure categories and a concise summary.

The user's answers are provided as a list where each item includes the question text and the rating given:
{{{answersWithQuestions}}}

Analyze the answers and calculate intensity scores for the following categories:
- **Stress & Pressure**: Q1, Q5, Q11. Max raw score for this category: 3 questions * 4 (Always) = 12. Scale to 0-100%.
- **Anxiety**: Q2, Q6, Q12, Q13. Max raw score: 4 questions * 4 = 16. Scale to 0-100%.
- **Emotional Health**: Q3, Q9, Q10, Q14, Q15. Max raw score: 5 questions * 4 = 20. Scale to 0-100%.
- **Sleep & Physical Health**: Q7, Q8, Q17. Max raw score: 3 questions * 4 = 12. Scale to 0-100%.
- **Social Support**: Q18. Max raw score: 1 question * 4 = 4. Scale to 0-100%.
- **Focus & Digital Behavior**: Q4, Q16. Max raw score: 2 questions * 4 = 8. Scale to 0-100%.
- **Hopelessness**: Q19, Q20. Max raw score: 2 questions * 4 = 8. Scale to 0-100%.

Based on the overall pattern of answers and specific attention to the 'Hopelessness' category, assign one of the following risk levels:
- **mild**: Overall low scores across categories.
- **moderate**: Some elevated scores in certain categories, but not severe or pervasive.
- **high**: Consistently elevated scores across multiple categories, indicating significant distress.
- **critical**: Very high scores, especially if the 'Hopelessness' category score is high (e.g., above 75%). This requires immediate attention.

Ensure the 'pressureCategories' in your output JSON uses the exact category names provided above.
Provide a concise, empathetic summary of your assessment, explaining the assigned risk level and highlighting 1-2 most impactful pressure categories.
`,
});

// Flow Definition
const aiMentalStateAssessmentFlow = ai.defineFlow(
  {
    name: 'aiMentalStateAssessmentFlow',
    inputSchema: AiMentalStateAssessmentInputSchema,
    outputSchema: AiMentalStateAssessmentOutputSchema,
  },
  async (input) => {
    // Pre-process the answers into a formatted string to avoid issues with Handlebars helpers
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
