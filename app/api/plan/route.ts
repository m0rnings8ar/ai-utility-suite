import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { goal, timeframe, provider = 'openai' } = await request.json();

    if (!goal || typeof goal !== 'string') {
      return NextResponse.json(
        { error: 'Goal is required' },
        { status: 400 }
      );
    }

    const timeframeContext = {
      'short-term': 'days to weeks',
      'medium-term': 'weeks to months',
      'long-term': 'months to years',
    }[timeframe] || 'the specified timeframe';

    const systemPrompt = `You are an expert strategic planner. Create detailed, actionable plans with clear steps, milestones, and timelines. Consider potential obstacles and provide solutions.`;
    const userPrompt = `Create a comprehensive ${timeframe} plan to achieve the following goal:\n\n${goal}\n\nBreak down the plan into clear phases, actionable steps, milestones, and include considerations for potential challenges. Format it in a structured, easy-to-follow manner.`;

    const plan = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.7);

    return NextResponse.json({ plan });
  } catch (error) {
    console.error('Plan API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate plan' },
      { status: 500 }
    );
  }
}

