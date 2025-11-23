import { GoogleGenAI } from "@google/genai";

// Initialize Gemini AI
// NOTE: This assumes process.env.API_KEY is set in the environment.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const searchWithAI = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are a helpful, encouraging, and knowledgeable educational assistant for the "Phone Lee" EdTech platform. 
      Your goal is to help students with their academic queries, specific to Physics, Chemistry, Math, and Biology.
      Keep answers concise (under 150 words if possible), formatted nicely with Markdown, and extremely encouraging.
      If the query is not educational, politely steer them back to studying.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the knowledge base right now. Please check your internet connection.";
  }
};
