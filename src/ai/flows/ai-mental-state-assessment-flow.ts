'use server';
/**
 * @fileOverview Deep AI mental state assessment flow for Zenova.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { QUESTIONS_COUNT, questions } from '@/constants/assessment';

const AiMentalStateAssessmentInputSchema = z.object({
  answers: z.array(z.number().min(0).max(4)).length(QUESTIONS_COUNT).describe(`An array of ${QUESTIONS_COUNT} survey answers (0-4).`),
});
export type AiMentalStateAssessmentInput = z.infer<typeof AiMentalStateAssessmentInputSchema>;

const AiMentalStateAssessmentOutputSchema = z.object({
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).describe('Assessed risk level.'),
  analysis: z.object({
    cognitiveLoad: z.number().min(0).max(100).describe('Mental work and focus intensity.'),
    emotionalResilience: z.number().min(0).max(100).describe('Ability to bounce back from stress.'),
    socialConnectivity: z.number().min(0).max(100).describe('Sense of belonging and support.'),
    sleepHygiene: z.number().min(0).max(100).describe('Rest quality and restorative habits.'),
  }).describe('The detailed analysis results.'),
  summary: z.string().describe('Empathetic and analytical summary of the user state.'),
  recommendation: z.string().describe('Specific next step for the user.'),
});
export type AiMentalStateAssessmentOutput = z.infer<typeof AiMentalStateAssessmentOutputSchema>;

const mentalStateAssessmentPrompt = ai.definePrompt({
  name: 'mentalStateAssessmentPrompt',
  input: { schema: z.object({ answersWithQuestions: z.string() }) },
  output: { schema: AiMentalStateAssessmentOutputSchema },
  prompt: `You are Zenova, a sophisticated mental health diagnostic AI. Analyze the following 20-question survey responses (scored 0-4).

DIAGNOSTIC CRITERIA:
1. Normal (Green): Low total score. High emotional resilience, stable mood.
2. Stress (Yellow): Moderate cognitive load, some irritation, but functioning.
3. Depression (Orange): Low emotional resilience, social withdrawal, persistent fatigue.
4. High Risk (Red): Very high scores or markers of total hopelessness.

SURVEY DATA:
{{{answersWithQuestions}}}

Provide a detailed diagnostic analysis including intensity scores (0-100) for Cognitive Load, Emotional Resilience, Social Connectivity, and Sleep Hygiene. Write a deeply empathetic summary and clear recommendation.`,
});

export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  const answersWithQuestions = input.answers.map((ans, i) => `Q${i+1}: ${questions[i]} - Score: ${ans}`).join('\n');
  
  try {
    const { output } = await mentalStateAssessmentPrompt({ answersWithQuestions });
    if (!output || !output.analysis) throw new Error('Incomplete output from AI');
    return output;
  } catch (error) {
    console.error("AI Assessment Error (Using Fallback Engine):", error);
    
    const total = input.answers.reduce((a, b) => a + b, 0);
    const maxPossible = QUESTIONS_COUNT * 4;
    const ratio = total / maxPossible;
    
    let level: 'Normal' | 'Stress' | 'Depression' | 'High Risk' = 'Normal';
    if (ratio > 0.7) level = 'High Risk';
    else if (ratio > 0.45) level = 'Depression';
    else if (ratio > 0.25) level = 'Stress';
    
    return {
      riskLevel: level,
      analysis: { 
        cognitiveLoad: Math.min((total / maxPossible) * 100 + 10, 100),
        emotionalResilience: Math.max(100 - (total / maxPossible) * 100, 0),
        socialConnectivity: Math.max(80 - (total / maxPossible) * 50, 20),
        sleepHygiene: Math.max(70 - (total / maxPossible) * 60, 10),
      },
      summary: `Zenova has carefully reviewed your responses. We've identified signs of ${level.toLowerCase()}. Your mind is carrying a significant weight right now, and it's important to acknowledge that your feelings are valid and heard.`,
      recommendation: level === 'High Risk' 
        ? "We urge you to speak with a professional immediately. You are not alone." 
        : "We recommend focusing on grounding exercises and consistent sleep patterns to restore your balance."
    };
  }
}
