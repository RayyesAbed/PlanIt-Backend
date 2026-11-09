import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set!");
}

export const geminiAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const googleGeminiConnect = async () => {
  try {
    await geminiAI.models.list();

    console.log("Connected to Gemini AI successfully");
  } catch (error) {
    console.error("Error connecting to Google Gemini:", error);
    process.exit(1);
  }
};
