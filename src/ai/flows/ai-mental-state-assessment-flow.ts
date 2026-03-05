
'use server';
/**
 * @fileOverview Refined AI mental state assessment flow for Zenova.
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
1. Normal (Green): Healthy management.
2. Stress (Yellow): High workload/pressure symptoms.
3. Depression (Orange): Persistent low mood/fatigue.
4. High Risk (Red): Hopelessness or desire to give up.

Survey:
{{{answersWithQuestions}}}

Provide a supportive summary and intensity scores for stress categories.`,
});

export async function aiMentalStateAssessment(input: AiMentalStateAssessmentInput): Promise<AiMentalStateAssessmentOutput> {
  // Pre-format the string in JS to avoid Handlebars helper errors
  const answersWithQuestions = input.answers.map((ans, i) => `Q${i+1}: ${questions[i]} - Score: ${ans}`).join('\n');
  
  try {
    const { output } = await mentalStateAssessmentPrompt({ answersWithQuestions });
    return output!;
  } catch (error) {
    console.error("AI Assessment Error:", error);
    // Robust fallback logic
    const total = input.answers.reduce((a, b) => a + b, 0);
    const critical = input.answers[18] + input.answers[19];
    let level: 'Normal' | 'Stress' | 'Depression' | 'High Risk' = 'Normal';
    
    if (critical >= 6 || total > 55) level = 'High Risk';
    else if (total > 35) level = 'Depression';
    else if (total > 15) level = 'Stress';
    
    return {
      riskLevel: level,
      pressureCategories: { 
        "General Stress": Math.min((total/80)*100, 100),
        "Emotional Fatigue": Math.min(((input.answers[2]+input.answers[7])/8)*100, 100)
      },
      summary: `Based on your survey patterns, you are currently in the ${level} category. Zenova is here to support you.`
    };
  }
}
