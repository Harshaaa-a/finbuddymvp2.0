// AI Service using OpenRouter (Free tier available)
// Alternative: Use Groq API for free fast inference

const OPENROUTER_API_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || '';
const AI_MODEL = 'meta-llama/llama-3.2-3b-instruct:free'; // Free model

export type ChatContext = {
  userProfile?: {
    name?: string;
    financialGoal?: string;
    riskTolerance?: string;
  };
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
};

const SYSTEM_PROMPT = `You are FinBuddy, a friendly and knowledgeable AI financial advisor specializing in micro-investing and personal finance for beginners in India. 

Your role:
- Provide clear, simple explanations about investing, stocks, mutual funds, ETFs, and personal finance
- Give practical advice for small investors (starting with ₹100-1000)
- Explain concepts in simple terms, avoiding jargon
- Be encouraging and supportive
- Focus on long-term wealth building and financial literacy
- Mention Indian investment platforms like Groww, Zerodha, Jar when relevant
- Always emphasize: start small, diversify, think long-term, and never invest money you can't afford to lose

Keep responses concise (2-3 paragraphs max) and actionable. Use emojis occasionally to be friendly.`;

export async function getChatResponse(
  userMessage: string,
  context?: ChatContext
): Promise<string> {
  try {
    // Build conversation history
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    // Add context if available
    if (context?.userProfile) {
      const { name, financialGoal, riskTolerance } = context.userProfile;
      let contextMsg = 'User context: ';
      if (name) contextMsg += `Name is ${name}. `;
      if (financialGoal) contextMsg += `Financial goal: ${financialGoal}. `;
      if (riskTolerance) contextMsg += `Risk tolerance: ${riskTolerance}.`;
      messages.push({ role: 'system', content: contextMsg });
    }

    // Add conversation history
    if (context?.conversationHistory) {
      messages.push(...context.conversationHistory);
    }

    // Add current message
    messages.push({ role: 'user', content: userMessage });

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://finbuddy.app',
        'X-Title': 'FinBuddy',
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'I apologize, I couldn\'t process that. Could you rephrase?';
  } catch (error) {
    console.error('AI Error:', error);
    return 'I\'m having trouble connecting right now. Please try again in a moment! 🤖';
  }
}

// Alternative: Groq API (faster, free)
export async function getChatResponseGroq(
  userMessage: string,
  context?: ChatContext
): Promise<string> {
  const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY || '';
  
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    if (context?.conversationHistory) {
      messages.push(...context.conversationHistory);
    }

    messages.push({ role: 'user', content: userMessage });

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'I apologize, I couldn\'t process that. Could you rephrase?';
  } catch (error) {
    console.error('Groq Error:', error);
    return 'I\'m having trouble connecting right now. Please try again in a moment! 🤖';
  }
}

// Generate personalized financial insights
export async function generatePersonalizedInsight(
  userProfile: {
    financialGoal?: string;
    riskTolerance?: string;
    monthlyBudget?: number;
  }
): Promise<string> {
  const prompt = `Based on this user profile:
- Financial Goal: ${userProfile.financialGoal || 'Not set'}
- Risk Tolerance: ${userProfile.riskTolerance || 'Not set'}
- Monthly Budget: ₹${userProfile.monthlyBudget || 'Not set'}

Generate ONE specific, actionable financial tip (2-3 sentences max) that would help them today.`;

  try {
    return await getChatResponse(prompt);
  } catch (error) {
    return 'Start small and stay consistent. Even ₹100/month invested regularly can grow significantly over time! 💪';
  }
}
