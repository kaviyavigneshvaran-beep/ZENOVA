
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Genkit initialization with Google AI plugin
// Note: Google AI plugin automatically looks for GOOGLE_GENAI_API_KEY environment variable.
export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-1.5-flash',
});
