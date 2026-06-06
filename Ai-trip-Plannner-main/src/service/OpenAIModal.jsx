/*
 * Alternative AI Service - OpenAI GPT
 * Install: npm install openai
 */

import OpenAI from 'openai';

const openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!openaiApiKey) {
  console.error("OpenAI API Key is missing! Add VITE_OPENAI_API_KEY to your .env file.");
} else {
  console.log("OpenAI API Key loaded successfully");
}

const openai = new OpenAI({
  apiKey: openaiApiKey,
  dangerouslyAllowBrowser: true // Only for client-side usage
});

const generationConfig = {
  model: "gpt-3.5-turbo",
  temperature: 0.7,
  max_tokens: 2000,
  response_format: { type: "json_object" }
};

export const chatSession = {
  async sendMessage(prompt) {
    try {
      console.log("Sending request to OpenAI with prompt:", prompt);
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
      console.log("OpenAI response received:", response);

      return {
        response: {
          text: () => response
        }
      };
    } catch (error) {
      console.error("OpenAI API Error:", error);
      throw error;
    }
  }
};