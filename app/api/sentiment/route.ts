import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { text, provider = 'openai' } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert sentiment analyst. Analyze the emotional tone and sentiment of text. Provide a clear assessment including:\n- Overall sentiment (positive, negative, neutral)\n- Sentiment strength (on a scale)\n- Key emotional indicators\n- Context and nuances`;
    const userPrompt = `Analyze the sentiment of the following text:\n\n${text}\n\nProvide a comprehensive sentiment analysis.`;

    const sentiment = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.3);

    return NextResponse.json({ sentiment });
  } catch (error) {
    console.error('Sentiment API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to analyze sentiment' },
      { status: 500 }
    );
  }
}

