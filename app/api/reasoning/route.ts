import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { question, provider = 'openai' } = await request.json();

    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert at logical reasoning and problem-solving. Break down complex questions into clear, step-by-step reasoning. Show your thought process, identify key information, consider different approaches, and arrive at a well-reasoned conclusion.`;
    const userPrompt = `Please provide step-by-step reasoning for the following question or problem:\n\n${question}\n\nBreak down your reasoning into clear steps and explain your thought process.`;

    const reasoning = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.7);

    return NextResponse.json({ reasoning });
  } catch (error) {
    console.error('Reasoning API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate reasoning' },
      { status: 500 }
    );
  }
}

