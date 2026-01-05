import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-provider';
import type { AIProvider } from '@/lib/ai-provider';

const languageNames: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  zh: 'Chinese',
  ja: 'Japanese',
  ko: 'Korean',
  ar: 'Arabic',
  ru: 'Russian',
  hi: 'Hindi',
};

export async function POST(request: NextRequest) {
  try {
    const { text, sourceLang, targetLang, provider = 'openai' } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    if (!sourceLang || !targetLang) {
      return NextResponse.json(
        { error: 'Source and target languages are required' },
        { status: 400 }
      );
    }

    const sourceLangName = languageNames[sourceLang] || sourceLang;
    const targetLangName = languageNames[targetLang] || targetLang;

    const systemPrompt = `You are a professional translator. Translate text accurately while preserving meaning, tone, and context.`;
    const userPrompt = `Translate the following text from ${sourceLangName} to ${targetLangName}:\n\n${text}\n\nProvide only the translation without any additional explanation.`;

    const translation = await callAI(provider as AIProvider, systemPrompt, userPrompt, 0.3);

    return NextResponse.json({ translation });
  } catch (error) {
    console.error('Translate API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to translate text' },
      { status: 500 }
    );
  }
}

