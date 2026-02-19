
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTCMAdvice = async (symptoms: string, language: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User symptoms: ${symptoms}. Based on these symptoms, suggest which TCM service (General Consultation, Acupuncture, or Bone-setting) might be best. Provide a brief explanation in ${language}. Keep it professional and include a disclaimer.`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "抱歉，智能助理暫時無法提供建議。如有急需請致電診所。";
  }
};
