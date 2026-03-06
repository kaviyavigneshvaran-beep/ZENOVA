'use server';
/**
 * @fileOverview Deep AI mental state assessment flow for Zenova.
 * Expanded to 70 questions for ultra-high-resolution emotional mapping.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const QUESTIONS_COUNT = 70;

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

export const questions = [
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
  'Do you feel a sense of dread in the morning?',
  'Are you avoiding social interactions lately?',
  'Do you feel disconnected from your body?',
  'Is it hard to make simple decisions?',
  'Do you feel like you are "on edge" constantly?',
  'Have you noticed changes in your appetite?',
  'Do you feel misunderstood by those closest to you?',
  'Is your mind racing with intrusive thoughts?',
  'Do you feel like you are losing control?',
  'Are you finding it hard to find beauty in life?',
  'Do you feel like you\'re carrying a heavy burden?',
  'Is your mind often filled with "what if" scenarios?',
  'Do you find it hard to feel excited about things you used to love?',
  'Are you feeling physically tense or tight in your body?',
  'Does it feel like your emotions are "muted" or numb?',
  'Do you feel a need to hide your true feelings from others?',
  'Is your sense of time feeling distorted or slow?',
  'Do you feel like you are constantly waiting for something bad to happen?',
  'Are you finding it difficult to forgive yourself for small mistakes?',
  'Do you feel a longing for a sense of belonging?',
  'Do you feel like your potential is being wasted?',
  'Is it hard for you to trust your own instincts right now?',
  'Do you feel like you are performing a role rather than being yourself?',
  'Are you sensitive to criticism or perceived judgment?',
  'Do you feel a lack of purpose in your daily routine?',
  'Is it difficult for you to maintain eye contact with others?',
  'Do you feel like you are trapped in a cycle you can\'t break?',
  'Are you experiencing frequent headaches or physical discomfort?',
  'Do you find yourself withdrawing even when you need help?',
  'Do you feel a sense of envy towards others\' apparent happiness?',
  'Is your inner voice mostly critical or harsh?',
  'Do you feel like the world is moving too fast for you?',
  'Are you struggling to remember small details or appointments?',
  'Do you feel a physical weight on your chest or shoulders?',
  'Is it hard for you to imagine a positive outcome for your current situation?',
  'Do you feel like you have to be "perfect" to be loved?',
  'Are you neglecting your personal hygiene or surroundings?',
  'Do you feel like your emotions are unpredictable or volatile?',
  'Is it hard for you to ask for help when you are struggling?',
  'Do you feel a lack of control over your own thoughts?',
  'Are you finding it hard to enjoy the company of your friends?',
  'Do you feel like your life is lacks meaningful direction?',
  'Is your sleep interrupted by vivid or disturbing dreams?',
  'Do you feel a constant need for validation from others?',
  'Is it hard for you to be present in the current moment?',
  'Do you feel like you are being watched or judged by strangers?',
  'Are you experiencing a loss of interest in hobbies you once enjoyed?',
  'Do you feel like you are running out of time to achieve your goals?',
  'Is it difficult for you to feel compassion for yourself?',
  'Do you feel a deep sense of dissatisfaction with your life?'
];

const mentalStateAssessmentPrompt = ai.definePrompt({
  name: 'mentalStateAssessmentPrompt',
  input: { schema: z.object({ answersWithQuestions: z.string() }) },
  output: { schema: AiMentalStateAssessmentOutputSchema },
  prompt: `You are Zenova, a sophisticated mental health diagnostic AI. Analyze the following 70-question survey responses (scored 0-4).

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