import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
// In a real app, we would throw if missing, but for this demo UI we handle it gracefully in the component.

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    return "I'm currently in offline demo mode. Please configure an API KEY to chat with the real Amazon Life AI.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: "You are the Amazon Life Assistant, a helpful AI for a futuristic smart home ecosystem. You are concise, friendly, and knowledgeable about smart home automation, energy efficiency, and wellness. Keep responses under 50 words.",
      }
    });
    return response.text || "I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I seem to be having trouble connecting to the LifeOS cloud.";
  }
};