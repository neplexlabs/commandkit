import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { configureAI } from '@commandkit/ai';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const model = google.languageModel(
  process.env.GOOGLE_AI_MODEL?.trim() || 'gemini-3.6-flash',
);

configureAI({
  selectAiModel: async () => {
    return {
      model,
    };
  },
});
