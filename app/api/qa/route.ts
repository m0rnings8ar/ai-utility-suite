import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { context, question, provider = 'openai' } = await request.json();

    if (!context || typeof context !== 'string') {
      return NextResponse.json(
        { error: 'Context is required' },
        { status: 400 }
      );
    }

    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert at answering questions based on provided context. Answer questions accurately using only the information from the context. If the answer cannot be found in the context, say so clearly.`;
    const userPrompt = `Based on the following context, answer the question.\n\nContext:\n${context}\n\nQuestion: ${question}\n\nAnswer:`;

    const answer = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.3);

    return NextResponse.json({ answer });
  } catch (error) {
    console.error('QA API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to answer question' },
      { status: 500 }
    );
  }
}

