import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

const extractionPrompts: Record<string, string> = {
  entities:
    'Extract all named entities including people, places, organizations, and other proper nouns. Format as a structured list.',
  dates: 'Extract all dates, times, and temporal references. Format them clearly with context.',
  numbers:
    'Extract all numbers, statistics, percentages, and numerical data. Include context for each number.',
  keywords: 'Extract the most important keywords and key terms. List them in order of relevance.',
  contacts:
    'Extract all contact information including emails, phone numbers, addresses, and social media handles.',
  custom:
    'Extract the most important and relevant information from the text. Format it in a structured way.',
};

export async function POST(request: NextRequest) {
  try {
    const { text, extractionType, provider = 'openai' } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const extractionInstruction = extractionPrompts[extractionType] || extractionPrompts.custom;

    const systemPrompt = `You are an expert at extracting structured information from text. Extract data accurately and format it clearly.`;
    const userPrompt = `${extractionInstruction}\n\nText:\n${text}\n\nProvide the extracted information in a clear, structured format.`;

    const extraction = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.3);

    return NextResponse.json({ extraction });
  } catch (error) {
    console.error('Extract API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to extract data' },
      { status: 500 }
    );
  }
}
