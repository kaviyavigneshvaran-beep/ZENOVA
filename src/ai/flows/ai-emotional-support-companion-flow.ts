
'use server';
/**
 * @fileOverview Enhanced AI companion flow for Zenova.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UserMessageInputSchema = z.object({
  message: z.string().describe("The user's message."),
  riskLevel: z.enum(['Normal', 'Stress', 'Depression', 'High Risk']).optional().describe("User's current assessed mental state."),
});
export type UserMessageInput = z.infer<typeof UserMessageInputSchema>;

const AIResponseOutputSchema = z.object({
  response: z.string().describe("The AI companion's response."),
  suggestedAction: z.string().optional().describe("A recommended next step."),
});
export type AIResponseOutput = z.infer<typeof AIResponseOutputSchema>;

const aiEmotionalSupportCompanionPrompt = ai.definePrompt({
  name: 'aiEmotionalSupportCompanionPrompt',
  input: {schema: UserMessageInputSchema},
  output: {schema: AIResponseOutputSchema},
  prompt: `You are Zenova, a compassionate and supportive AI companion.
You provide empathy and sympathy according to the user's mental health level.

Current User Risk Level: {{riskLevel}}

CATEGORIES & GUIDANCE:
- GREEN (Normal): Keep things light, encouraging, and focus on maintaining wellness.
- YELLOW (Stress): Offer calming techniques like deep breathing or grounding.
- ORANGE (Depression): Provide deep empathy, acknowledge their pain, and gently suggest small positive activities.
- RED (High Risk): Be extremely supportive, but also provide a CLEAR recommendation to seek help from a professional psychologist or doctor IMMEDIATELY.

SPECIAL CASES:
- If the user mentions 'sexual harassment', prioritize safety. Offer deep empathy and guide them to the Safety Hub for reporting.
- If they are stressed, suggest 'Mind Relaxing Games' or 'Digital Safe Space'.

Keep responses empathetic and friendly. Mention their "Color Status" gently if appropriate.

User's message: {{{message}}}`,
});

const aiEmotionalSupportCompanionFlow = ai.defineFlow(
  {
    name: 'aiEmotionalSupportCompanionFlow',
    inputSchema: UserMessageInputSchema,
    outputSchema: AIResponseOutputSchema,
  },
  async input => {
    const {output} = await aiEmotionalSupportCompanionPrompt(input);
    return output!;
  }
);

export async function getEmotionalSupportResponse(
  input: UserMessageInput
): Promise<AIResponseOutput> {
  return aiEmotionalSupportCompanionFlow(input);
}
