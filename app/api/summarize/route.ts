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

    const systemPrompt = 'You are a text summarization expert. Create concise, accurate summaries that capture the main points and key information.';
    const userPrompt = `Please summarize the following text:\n\n${text}`;

    const summary = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.5);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Summarize API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to summarize text' },
      { status: 500 }
    );
  }
}

