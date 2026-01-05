import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { code, language, provider = 'openai' } = await request.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

    const langContext = language === 'auto' ? 'the programming language' : language;

    const systemPrompt = `You are an expert programming instructor. Explain code clearly and in simple terms, breaking down complex concepts. Cover what the code does, how it works, and key concepts.`;
    const userPrompt = `Explain the following ${langContext} code in simple terms:\n\n\`\`\`${language !== 'auto' ? language : ''}\n${code}\n\`\`\`\n\nProvide a clear explanation covering:\n1. What the code does\n2. How it works (step by step)\n3. Key concepts and patterns used\n4. Any important details or edge cases`;

    const explanation = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.5);

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error('Explain API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to explain code' },
      { status: 500 }
    );
  }
}
