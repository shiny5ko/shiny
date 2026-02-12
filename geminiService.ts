
import { GoogleGenAI } from "@google/genai";

export const generateProductDescription = async (productName: string, category: string) => {
  // Fix: Create a new GoogleGenAI instance right before making an API call to ensure it uses the most up-to-date API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a luxury, high-end product description for a ${category} item named "${productName}". Use elegant language, mention exclusivity, and premium ingredients/materials. Keep it under 100 words.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });
    // Fix: Access the .text property directly (not a method)
    return response.text || "Luxury refined for your collection.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The pinnacle of elegance and sophistication.";
  }
};

export const getStoreInsights = async (ordersCount: number, productsCount: number) => {
  // Fix: Create a new GoogleGenAI instance right before making an API call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a high-end retail consultant. I have ${ordersCount} orders and ${productsCount} products in my store. Give me 3 bullet points on how to increase luxury brand appeal and drive more sales.`,
      config: {
        temperature: 0.7,
      },
    });
    // Fix: Access the .text property directly
    return response.text || "Focus on exclusivity and customer experience.";
  } catch (error) {
    return "Focus on premium branding and high-touch service.";
  }
};
