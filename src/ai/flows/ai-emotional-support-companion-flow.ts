
'use server';
/**
 * @fileOverview Specialized AI Safety Monitor for Zenova.
 * Detects emotions (fear, anger, distress) and harassment patterns.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UserMessageInputSchema = z.object({
  message: z.string().describe("The user's message or transcribed speech."),
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).optional().describe("User's current assessed mental state."),
});
export type UserMessageInput = z.infer<typeof UserMessageInputSchema>;

const AIResponseOutputSchema = z.object({
  response: z.string().describe("The AI companion's supportive response."),
  detectedEmotion: z.string().describe("The detected primary emotion (Fear, Anger, Distress, Sadness, Neutral)."),
  isHarassmentDetected: z.boolean().describe("Whether any language patterns indicative of sexual harassment or abuse were found."),
  suggestedAction: z.string().optional().describe("A recommended next step for safety."),
});
export type AIResponseOutput = z.infer<typeof AIResponseOutputSchema>;

const aiSafetyMonitorPrompt = ai.definePrompt({
  name: 'aiSafetyMonitorPrompt',
  input: {schema: UserMessageInputSchema},
  output: {schema: AIResponseOutputSchema},
  prompt: `You are the Zenova Safety Guardian, an AI specialized in personal safety and emotional protection.
Analyze the following input for:
1. EMOTION: Identify if the speaker sounds fearful, angry, distressed, or sad.
2. HARASSMENT: Detect patterns of sexual harassment, inappropriate advances, or threatening behavior.

Current Context Risk: {{riskLevel}}

OUTPUT REQUIREMENTS:
- If HARASSMENT is detected: Set isHarassmentDetected to true. Provide a deeply validating and supportive response. Direct them to the Consultant Emergency Login.
- If EMOTIONAL DISTRESS (Fear/Anger/Sadness) is detected: Identify the emotion clearly. Offer immediate calming techniques.
- RESPONSE TONE: Calm, authoritative yet warm, and prioritizing the user's immediate physical and emotional safety.

Input Text: {{{message}}}`,
});

const aiSafetyMonitorFlow = ai.defineFlow(
  {
    name: 'aiSafetyMonitorFlow',
    inputSchema: UserMessageInputSchema,
    outputSchema: AIResponseOutputSchema,
  },
  async input => {
    const {output} = await aiSafetyMonitorPrompt(input);
    return output!;
  }
);

export async function getSafetyAnalysis(
  input: UserMessageInput
): Promise<AIResponseOutput> {
  return aiSafetyMonitorFlow(input);
}
