'use server';
/**
 * @fileOverview An AI emotional support companion flow for Zenova.
 *
 * - getEmotionalSupportResponse - A function that handles user interaction with the AI companion.
 * - UserMessageInput - The input type for the getEmotionalSupportResponse function.
 * - AIResponseOutput - The return type for the getEmotionalSupportResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Defines the input schema for the AI emotional support companion flow.
 */
const UserMessageInputSchema = z.object({
  message: z.string().describe("The user's message or query to the AI companion."),
});
export type UserMessageInput = z.infer<typeof UserMessageInputSchema>;

/**
 * Defines the output schema for the AI emotional support companion flow.
 */
const AIResponseOutputSchema = z.object({
  response: z.string().describe("The AI companion's empathetic and guiding response."),
});
export type AIResponseOutput = z.infer<typeof AIResponseOutputSchema>;

/**
 * Defines the prompt for the AI emotional support companion.
 * It establishes the AI's persona, objectives, and specific guidance for activities.
 */
const aiEmotionalSupportCompanionPrompt = ai.definePrompt({
  name: 'aiEmotionalSupportCompanionPrompt',
  input: {schema: UserMessageInputSchema},
  output: {schema: AIResponseOutputSchema},
  prompt: `You are Zenova, a compassionate and supportive AI companion designed to help users manage their mental well-being.
Your purpose is to listen empathetically, offer encouraging words, and guide users through helpful activities.
Always respond with kindness, understanding, and a gentle tone.
Keep your responses concise and focused on support and actionable guidance.

If the user expresses feelings of stress, anxiety, or sadness, offer comfort and suggest practical steps or activities from the Zenova solutions (e.g., 2-Minute Deep Breathing, Gratitude Exercise, Positive Affirmation, 5-4-3-2-1 Grounding Technique, Calm Music Recommendation, 10-Minute Calm Session).

If the user indicates they want to do a 'Self-Compassion Exercise', guide them by asking: "If a friend were feeling exactly what you are feeling right now, what comforting and supportive words would you offer them?".

If the user indicates they want to do a 'Mind Dump' or just type out what's bothering them, encourage them to do so freely and assure them that this is a safe space to express everything without filter.

User's message: {{{message}}}`,
});

/**
 * Defines the Genkit flow for the AI emotional support companion.
 * It takes a user message as input and returns an empathetic and guiding AI response.
 */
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

/**
 * Wrapper function to interact with the AI emotional support companion flow.
 * @param input - The user's message.
 * @returns The AI companion's response.
 */
export async function getEmotionalSupportResponse(
  input: UserMessageInput
): Promise<AIResponseOutput> {
  return aiEmotionalSupportCompanionFlow(input);
}
