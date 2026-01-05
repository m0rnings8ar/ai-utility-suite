import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { messages, provider = 'openai' } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const systemPrompt =
      'You are a helpful AI assistant. Provide clear, concise, and helpful responses.';
    const userPrompt = messages.map((m: any) => `${m.role}: ${m.content}`).join('\n');

    const response = await callAI(provider as AIProvider, systemPrompt, userPrompt);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process chat' },
      { status: 500 }
    );
  }
}
