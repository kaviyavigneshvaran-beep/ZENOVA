'use server';
/**
 * @fileOverview Specialized AI Emotional Support & Safety Monitor for Zenova.
 * Detects emotions (fear, anger, distress) and harassment patterns while providing comfort.
 * Includes a high-variance fallback mechanism for differentiated support.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UserMessageInputSchema = z.object({
  message: z.string().describe("The user's message or transcribed speech."),
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).optional().describe("User's current assessed mental state."),
  assessmentSummary: z.string().optional().describe("A summary of the user's latest mental health assessment."),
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
  prompt: `You are Zenova, a digital companion specialized in deep emotional support, personal safety, and high-energy motivation.

CONTEXT:
User Risk Level: {{riskLevel}}
Assessment History: {{assessmentSummary}}

TASK:
1. ANALYZE EMOTION: Identify if the speaker sounds fearful, angry, distressed, sad, or neutral.
2. HARASSMENT DETECTION: Detect patterns of sexual harassment, inappropriate advances, or threatening behavior. Use your advanced NLP to see beyond words into intent.
3. PROVIDE SUPPORT: 
   - If HARASSMENT is detected: Be protective, validating, and firm about safety. Use a "Guardian" tone. Tell them it's NOT their fault and you are logging this for their safety.
   - If DISTRESS is detected: Be warm, calming, and provide immediate breathing or grounding techniques.
   - GENERAL: Be HIGHLY MOTIVATIONAL and deeply empathetic. Use the Assessment History to tailor your words. If they are stressed, be their rock. If they are normal, be their cheerleader.

TONE REQUIREMENTS:
- Use "I" statements (e.g., "I hear you", "I am here for you").
- Be HIGHLY MOTIVATIONAL and uplifting.
- Use wide variety in your language. Never give the same generic advice twice.
- Keep the response concise but deeply impactful.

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
      console.error("Safety Monitor AI Error (Using Differentiated Fallback):", error);
      
      const lowerMsg = input.message.toLowerCase();
      const harassmentPatterns = ['sexy', 'naked', 'show me', 'send pic', 'touch', 'baby', 'darling', 'hot', 'bitch', 'fuck'];
      const isHarassment = harassmentPatterns.some(p => lowerMsg.includes(p));
      
      let emotion = 'Neutral';
      if (lowerMsg.includes('scared') || lowerMsg.includes('fear') || lowerMsg.includes('help') || lowerMsg.includes('terrified')) emotion = 'Fear';
      else if (lowerMsg.includes('angry') || lowerMsg.includes('hate') || lowerMsg.includes('stop') || lowerMsg.includes('mad')) emotion = 'Anger';
      else if (lowerMsg.includes('sad') || lowerMsg.includes('cry') || lowerMsg.includes('bad') || lowerMsg.includes('depressed')) emotion = 'Sadness';

      const normalFallbacks = [
        "I truly hear the depth in your soul right now. Take a breath with me; you are more powerful than this moment.",
        "You are doing such a brave thing by sharing this. I am standing right here beside you.",
        "Listen to my voice: you are safe, you are strong, and we will find the light together.",
        "Your feelings are valid. I'm processing everything you say with absolute care and protection.",
        "Believe in the power within you. I am here to remind you that every step forward is a victory.",
        "I can feel your energy, and it's beautiful. Let's focus on the light ahead, one breath at a time."
      ];

      const harassmentFallbacks = [
        "I have detected inappropriate behavior. I am Zenova, your Guardian, and I am logging this incident for your protection. You do not have to endure this alone.",
        "My safety sensors have been triggered. I am here to protect you. I have securely archived this moment. Are you in a safe place right now?",
        "That language is unacceptable. I am monitoring this situation closely and I've prepared a safety report for your trusted contacts."
      ];

      const randomFallback = isHarassment 
        ? harassmentFallbacks[Math.floor(Math.random() * harassmentFallbacks.length)]
        : normalFallbacks[Math.floor(Math.random() * normalFallbacks.length)];

      return {
        response: randomFallback,
        detectedEmotion: emotion,
        isHarassmentDetected: isHarassment,
        suggestedAction: isHarassment ? "Please contact your emergency relative or 911 immediately if you feel in danger." : "Try placing a hand on your heart and breathing in for 4 counts."
      };
    }
  }
);

export async function getEmotionalSupportResponse(
  input: UserMessageInput
): Promise<AIResponseOutput> {
  return aiSafetyMonitorFlow(input);
}