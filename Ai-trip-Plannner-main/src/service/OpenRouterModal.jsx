/*
 * Alternative AI Service - OpenRouter
 * Install: npm install openai
 */

import OpenAI from 'openai';

const openRouterApiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

if (!openRouterApiKey) {
  console.error("OpenRouter API Key is missing! Add VITE_OPENROUTER_API_KEY to your .env file.");
} else {
  console.log("OpenRouter API Key loaded successfully");
}

const openai = new OpenAI({
  apiKey: openRouterApiKey,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true // Only for client-side usage
});

const generationConfig = {
  model: "anthropic/claude-3-haiku:beta", // You can change this to any model available on OpenRouter
  temperature: 0.7,
  max_tokens: 2000,
  response_format: { type: "json_object" }
};

export const chatSession = {
  async sendMessage(prompt) {
    try {
      console.log("Sending request to OpenRouter with prompt:", prompt);
      const completion = await openai.chat.completions.create({
        model: generationConfig.model,
        messages: [
          {
            role: "system",
            content: "You are a travel planning assistant. Always respond with valid JSON containing hotelOptions and itinerary arrays."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: generationConfig.temperature,
        max_tokens: generationConfig.max_tokens,
        response_format: generationConfig.response_format
      });

      const response = completion.choices[0].message.content;
      console.log("OpenRouter response received:", response);

      return {
        response: {
          text: () => response
        }
      };
    } catch (error) {
      console.error("OpenRouter API Error:", error);
      throw error;
    }
  }
};