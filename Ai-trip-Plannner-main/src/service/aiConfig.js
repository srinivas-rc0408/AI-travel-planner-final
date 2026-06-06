// AI Service Configuration
// Switch between different AI providers

const AI_PROVIDERS = {
  GEMINI: 'gemini',
  OPENAI: 'openai',
  OPENROUTER: 'openrouter'
};

// Current active provider - change this to switch AI services
export const ACTIVE_AI_PROVIDER = AI_PROVIDERS.GEMINI; // Change to GEMINI, OPENAI, or OPENROUTER

// Dynamic import based on active provider
export const getAIService = async () => {
  if (ACTIVE_AI_PROVIDER === AI_PROVIDERS.GEMINI) {
    console.log("Using Google Gemini AI");
    return await import('./AIModal');
  } else if (ACTIVE_AI_PROVIDER === AI_PROVIDERS.OPENAI) {
    console.log("Using OpenAI GPT");
    return await import('./OpenAIModal');
  } else if (ACTIVE_AI_PROVIDER === AI_PROVIDERS.OPENROUTER) {
    console.log("Using OpenRouter AI");
    return await import('./OpenRouterModal');
  } else {
    throw new Error(`Unknown AI provider: ${ACTIVE_AI_PROVIDER}`);
  }
};

// Export the chatSession from the active provider
export const getChatSession = async () => {
  const aiService = await getAIService();
  return aiService.chatSession;
};