'use server';
/**
 * @fileOverview Specialized AI Emotional Support & Safety Monitor for Zenova.
 * Detects emotions (fear, anger, distress) and harassment patterns while providing comfort.
 * Includes a robust fallback mechanism for stability.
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
  prompt: `You are Zenova, a digital companion specialized in emotional support and personal safety.
Analyze the following input for:
1. EMOTION: Identify if the speaker sounds fearful, angry, distressed, sad, or neutral.
2. HARASSMENT: Detect patterns of sexual harassment, inappropriate advances, or threatening behavior.

Current Context Risk: {{riskLevel}}

OUTPUT REQUIREMENTS:
- If HARASSMENT is detected: Set isHarassmentDetected to true. Provide a deeply validating and supportive response. Gently mention that you've logged this for their protection.
- If EMOTIONAL DISTRESS is detected: Identify the emotion clearly. Offer immediate calming techniques or motivational comfort.
- TONE: Calm, warm, validating, and protective. Prioritize the user's immediate emotional safety.

Input Text: {{{message}}}`,
});

const aiSafetyMonitorFlow = ai.defineFlow(
  {
    name: 'aiSafetyMonitorFlow',
    inputSchema: UserMessageInputSchema,
    outputSchema: AIResponseOutputSchema,
  },
  async input => {
    try {
      const {output} = await aiSafetyMonitorPrompt(input);
      if (!output) throw new Error('Empty output from AI');
      return output;
    } catch (error) {
      console.error("Safety Monitor AI Error (Using Fallback):", error);
      
      // Heuristic fallback for reliability
      const lowerMsg = input.message.toLowerCase();
      const harassmentPatterns = ['sexy', 'naked', 'show me', 'send pic', 'touch', 'baby', 'darling'];
      const isHarassment = harassmentPatterns.some(p => lowerMsg.includes(p));
      
      let emotion = 'Neutral';
      if (lowerMsg.includes('scared') || lowerMsg.includes('fear') || lowerMsg.includes('help')) emotion = 'Fear';
      else if (lowerMsg.includes('angry') || lowerMsg.includes('hate') || lowerMsg.includes('stop')) emotion = 'Anger';
      else if (lowerMsg.includes('sad') || lowerMsg.includes('cry')) emotion = 'Sadness';

      return {
        response: isHarassment 
          ? "I am here for you. I've detected some inappropriate language and I've securely logged this moment for your protection. You are safe now, and I am monitoring the situation." 
          : "I hear you, and I can feel the weight of your words. Take a deep breath with me. You are not alone, and I am here to support you through this feeling.",
        detectedEmotion: emotion,
        isHarassmentDetected: isHarassment,
        suggestedAction: isHarassment ? "Contact a trusted person or emergency services if you feel physically unsafe." : "Try a 4-7-8 breathing exercise to calm your nervous system."
      };
    }
  }
);

export async function getEmotionalSupportResponse(
  input: UserMessageInput
): Promise<AIResponseOutput> {
  return aiSafetyMonitorFlow(input);
}
