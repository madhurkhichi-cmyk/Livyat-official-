import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let client: GoogleGenAI | null = null;

if (apiKey) {
  client = new GoogleGenAI({ apiKey });
}

export const getStylingAdvice = async (query: string, context: string): Promise<string> => {
  if (!client) {
    console.warn("Gemini API Key is missing.");
    return "I'm sorry, I can't provide styling advice right now because my brain (API Key) is missing.";
  }

  try {
    const model = client.models;
    const response = await model.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `User Query: ${query}\n\nContext about current products: ${context}`,
        config: {
            systemInstruction: "You are 'Livyat AI', a high-end fashion stylist for the activewear brand Livyat. Your tone is professional, encouraging, and knowledgeable about fitness and fashion. Keep responses concise (under 100 words) and recommend products based on the context provided if relevant. Do not output markdown links, just clear text.",
            temperature: 0.7,
        }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the styling server right now. Please try again later.";
  }
};
