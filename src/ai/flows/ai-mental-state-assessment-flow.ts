
'use server';
/**
 * @fileOverview AI mental state assessment flow for Zenova.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiMentalStateAssessmentInputSchema = z.object({
  answers: z.array(z.number().min(0).max(4)).length(20).describe('An array of 20 survey answers (0-4).'),
});
export type AiMentalStateAssessmentInput = z.infer<typeof AiMentalStateAssessmentInputSchema>;

const AiMentalStateAssessmentOutputSchema = z.object({
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).describe('Assessed risk level.'),
  pressureCategories: z.record(z.string(), z.number().min(0).max(100)).describe('Category breakdown.'),
  summary: z.string().describe('Empathetic summary.'),
});
export type AiMentalStateAssessmentOutput = z.infer<typeof AiMentalStateAssessmentOutputSchema>;

const questions = [
  'Do you feel stressed most days?',
  'Do you find it difficult to relax?',
  'Feeling emotionally tired or drained?',
  'Struggle to focus on studies/work?',
  'Responsibilities feel overwhelming?',
  'Worry a lot about your future?',
  'Trouble sleeping recently?',
  'Still feel tired after resting?',
  'Lost interest in happy things?',
  'Feel lonely around others?',
  'Pressure from family/work?',
  'Anxious without knowing why?',
  'Overthink small problems?',
  'Irritated or frustrated easily?',
  'Compare yourself with others?',
  'Use phone to escape stress?',
  'Stress affecting physical health?',
  'Lack support from others?',
  'Feel hopeless about the future?',
  'Feel like giving up?',
];

const mentalStateAssessmentPrompt = ai.definePrompt({
  name: 'mentalStateAssessmentPrompt',
  input: { schema: z.object({ answersWithQuestions: z.string() }) },
  output: { schema: AiMentalStateAssessmentOutputSchema },
  prompt: `Analyze the following survey responses and determine the user's mental risk level.
  
Levels:
1. Normal: Healthy management.
2. Stress: High workload/pressure symptoms.
3. Depression: Persistent low mood/fatigue.
4. High Risk: Hopelessness or desire to give up.

Survey:
{{{answersWithQuestions}}}`,
});

export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  const answersWithQuestions = input.answers.map((ans, i) => `Q${i+1}: ${questions[i]} - ${ans}`).join('\n');
  
  try {
    const { output } = await mentalStateAssessmentPrompt({ answersWithQuestions });
    return output!;
  } catch (error) {
    // Fallback logic
    const total = input.answers.reduce((a, b) => a + b, 0);
    const critical = input.answers[18] + input.answers[19];
    let level: 'Normal' | 'Stress' | 'Depression' | 'High Risk' = 'Normal';
    if (critical >= 6) level = 'High Risk';
    else if (total > 45) level = 'Depression';
    else if (total > 25) level = 'Stress';
    
    return {
      riskLevel: level,
      pressureCategories: { "General": (total/80)*100 },
      summary: `Based on your score of ${total}, you are at ${level} level. Please speak to our AI Companion for next steps.`
    };
  }
}
