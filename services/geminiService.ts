import { GoogleGenAI, Type } from "@google/genai";
import { TripInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTripInsights = async (origin: string, destination: string): Promise<TripInsight | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide travel insights for a carpool trip from ${origin} to ${destination} in India. Include an estimated fair price (number only) per seat in Indian Rupees (INR), estimated duration given Indian traffic conditions, a short fun fact about the destination, and a generic expected weather forecast summary for this time of year.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedPrice: { type: Type.NUMBER, description: "Estimated price per seat in INR" },
            duration: { type: Type.STRING, description: "Estimated driving duration, e.g., '3h 30m'" },
            funFact: { type: Type.STRING, description: "A fun fact about the destination" },
            weatherForecast: { type: Type.STRING, description: "Brief weather summary" }
          },
          required: ["estimatedPrice", "duration", "funFact", "weatherForecast"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as TripInsight;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};

export const generateRideDescription = async (origin: string, destination: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a friendly, short description for a carpool ride from ${origin} to ${destination} in India. Mention it's a chill ride with good music or AC. Keep it under 2 sentences.`,
    });
    return response.text || "Reliable ride with a safe driver.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Reliable ride with a safe driver.";
  }
};