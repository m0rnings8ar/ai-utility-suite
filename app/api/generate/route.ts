import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

const textTypePrompts: Record<string, string> = {
  creative: 'You are a creative writer. Generate engaging, imaginative, and well-crafted creative content.',
  professional: 'You are a professional business writer. Generate clear, concise, and professional business content.',
  academic: 'You are an academic writer. Generate well-researched, formal, and scholarly content.',
  marketing: 'You are a marketing copywriter. Generate persuasive, engaging, and conversion-focused marketing content.',
  technical: 'You are a technical writer. Generate clear, accurate, and well-structured technical documentation.',
  story: 'You are a storyteller. Generate compelling narratives with engaging plots and characters.',
};

export async function POST(request: NextRequest) {
  try {
    const { prompt, textType, provider = 'openai' } = await request.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const systemPrompt = textTypePrompts[textType] || textTypePrompts.creative;
    const userPrompt = `Generate ${textType} content based on the following request:\n\n${prompt}\n\nMake sure the content is well-written, appropriate for the context, and meets the requirements.`;

    const generatedText = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.8);

    return NextResponse.json({ generatedText });
  } catch (error) {
    console.error('Generate API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate text' },
      { status: 500 }
    );
  }
}

