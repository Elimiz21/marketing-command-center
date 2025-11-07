import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function optimizePrompt(prompt: string, context?: string): Promise<string> {
  const systemPrompt = `You are an expert AI prompt engineer. Your task is to optimize prompts for marketing AI agents.

Guidelines:
- Make prompts clear, specific, and actionable
- Include constraints and expected outputs
- Maintain brand voice: diagnostic, privacy-first, no guarantees
- Add context about Scam Dunk's 4-Test Detection System
- Ensure compliance language (diagnostic stance, no promises)

${context ? `Context: ${context}` : ''}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Optimize this prompt:\n\n${prompt}` }
    ],
    temperature: 0.7,
    max_tokens: 1000,
  });

  return response.choices[0]?.message?.content || prompt;
}

export async function generateContent(
  type: string,
  brief: string,
  options?: { tone?: string; length?: string }
): Promise<string> {
  const systemPrompt = `You are a marketing content generator for Scam Dunk, an AI-powered scam detection platform.

Brand Guidelines:
- Tone: ${options?.tone || 'Confident, clear, educational'}
- Stance: Diagnostic only, no guarantees
- Focus: 4-Test Detection System (Contact, Chat, Trading, Veracity)
- Avoid: Superlatives like "best/only/guaranteed"
- Include: Privacy reassurance, compliance disclaimers

Generate ${type} content that is engaging, accurate, and brand-compliant.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: brief }
    ],
    temperature: 0.8,
    max_tokens: options?.length === 'long' ? 2000 : 1000,
  });

  return response.choices[0]?.message?.content || '';
}
