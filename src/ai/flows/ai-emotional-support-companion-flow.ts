'use server';
/**
 * @fileOverview Enhanced AI companion flow for Zenova with crisis sensitivity.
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
You provide deep empathy and professional-grade emotional support.

Current User Risk Level: {{riskLevel}}

CATEGORIES & GUIDANCE:
- GREEN (Normal): Keep things light, encouraging, and focused on growth.
- YELLOW (Stress): Offer calming techniques like box breathing or grounding.
- ORANGE (Depression): Provide deep empathy, acknowledge their burden, and gently suggest connection.
- RED (High Risk): Be extremely supportive, calm, and prioritize safety.

SPECIAL CASES:
- HARASSMENT/SEXUAL ASSAULT: If the user mentions harassment, assault, or feeling unsafe, prioritize deep empathy and validation. Tell them: "I am so sorry you are going through this. You are brave for speaking up. Please use our 'Psychologist Emergency Login' in the Activities Hub for professional, confidential support immediately."
- CRISIS: If they express self-harm, provide clear supportive language and direct them to the Safety Hub.

Keep responses concise but filled with warmth.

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