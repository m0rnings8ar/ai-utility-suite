import { GoogleGenerativeAI } from '@google/generative-ai';

export const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ''
);

export async function callGemini(
  systemPrompt: string,
  userPrompt: string,
  temperature: number = 0.7
) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    // Try different model names in order of preference
    // Note: Model availability depends on your API key and region
    const modelNames = [
      'gemini-pro',           // Most common, should work for most API keys
      'gemini-1.5-pro',      // Newer model
      'gemini-1.5-flash',    // Faster model
    ];

    let lastError: Error | null = null;

    for (const modelName of modelNames) {
      try {
        const model = genAI.getGenerativeModel({ 
          model: modelName,
          generationConfig: {
            temperature,
          },
        });

        // Combine system and user prompts for Gemini
        const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        return text || 'No response generated';
      } catch (modelError) {
        lastError = modelError instanceof Error ? modelError : new Error(String(modelError));
        // Continue to next model if this one fails
        continue;
      }
    }

    // If all models failed, throw the last error
    throw lastError || new Error('All Gemini models failed');
  } catch (error) {
    console.error('Gemini API Error:', error);
    if (error instanceof Error) {
      throw new Error(`Gemini Error: ${error.message}`);
    }
    throw new Error('Failed to generate response. Please check your API key.');
  }
}

