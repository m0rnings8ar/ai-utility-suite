import type { AIProvider } from './ai-provider';

export function getProvider(): AIProvider {
  if (typeof window === 'undefined') {
    return 'openai'; // Default for server-side
  }
  const savedProvider = localStorage.getItem('aiProvider');
  return (savedProvider === 'openai' || savedProvider === 'gemini') ? savedProvider : 'openai';
}

