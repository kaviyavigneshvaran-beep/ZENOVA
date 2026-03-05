'use server';
/**
 * @fileOverview Deep AI mental state assessment flow for Zenova.
 * Includes a robust fallback mechanism to handle API key errors gracefully.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiMentalStateAssessmentInputSchema = z.object({
  answers: z.array(z.number().min(0).max(4)).length(20).describe('An array of 20 survey answers (0-4).'),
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
  prompt: `You are Zenova, a sophisticated mental health diagnostic AI. Analyze the following 20 survey responses (scored 0-4, where 0 is 'Never' and 4 is 'Always').

DIAGNOSTIC CRITERIA:
1. Normal (Green): Total score < 25. High emotional resilience, stable mood.
2. Stress (Yellow): Total score 25-45. High cognitive load, some irritation, but maintaining function.
3. Depression (Orange): Total score 46-65. Low emotional resilience, social withdrawal, persistent fatigue.
4. High Risk (Red): Total score > 65 or high scores (>3) on the last 2 questions (hopelessness).

SURVEY DATA:
{{{answersWithQuestions}}}

Provide a detailed diagnostic analysis including intensity scores (0-100) for Cognitive Load, Emotional Resilience, Social Connectivity, and Sleep Hygiene. Write an analytical summary and a clear recommendation.`,
});

export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  const answersWithQuestions = input.answers.map((ans, i) => `Q${i+1}: ${questions[i]} - Score: ${ans}`).join('\n');
  
  try {
    const { output } = await mentalStateAssessmentPrompt({ answersWithQuestions });
    if (!output || !output.analysis) throw new Error('Incomplete output from AI');
    return output;
  } catch (error) {
    console.error("AI Assessment Error (Using Fallback Engine):", error);
    
    // Robust local heuristic fallback for stability
    const total = input.answers.reduce((a, b) => a + b, 0);
    const criticalScore = input.answers[18] + input.answers[19];
    
    let level: 'Normal' | 'Stress' | 'Depression' | 'High Risk' = 'Normal';
    if (criticalScore >= 6 || total > 65) level = 'High Risk';
    else if (total > 45) level = 'Depression';
    else if (total > 25) level = 'Stress';
    
    return {
      riskLevel: level,
      analysis: { 
        cognitiveLoad: Math.min(((input.answers[3] + input.answers[4] + input.answers[12]) / 12) * 100, 100),
        emotionalResilience: Math.max(100 - (((input.answers[2] + input.answers[13] + input.answers[18]) / 12) * 100), 0),
        socialConnectivity: Math.max(100 - (((input.answers[9] + input.answers[17]) / 8) * 100), 0),
        sleepHygiene: Math.max(100 - (((input.answers[6] + input.answers[7]) / 8) * 100), 0),
      },
      summary: `Our diagnostic engine has identified your current state as ${level}. This analysis is based on your reported levels of cognitive burden and emotional vitality.`,
      recommendation: level === 'High Risk' 
        ? "Please contact a professional psychologist or psychiatrist immediately for urgent care." 
        : "Continue using Zenova activities to maintain and improve your mental clarity."
    };
  }
}