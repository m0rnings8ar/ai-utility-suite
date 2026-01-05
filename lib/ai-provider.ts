import { callOpenAI } from './openai';
import { callGemini } from './gemini';

export type AIProvider = 'openai' | 'gemini';

export async function callAI(
  provider: AIProvider,
  systemPrompt: string,
  userPrompt: string,
  temperature: number = 0.7
) {
  if (provider === 'gemini') {
    return await callGemini(systemPrompt, userPrompt, temperature);
  } else {
    return await callOpenAI(systemPrompt, userPrompt, temperature);
  }
}

