import { GoogleGenAI } from "@google/genai";

export const generateCaption = async (base64Image: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("No API Key provided for Gemini");
    return "Memories frozen in time...";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Strip the header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: "Write a very short, nostalgic, 3-6 word caption for this photo. It should sound like something written in a diary or on the back of a Polaroid. Do not use quotes."
          }
        ]
      }
    });

    return response.text?.trim() || "Captured moment";
  } catch (error) {
    console.error("Error generating caption:", error);
    return "Just another magic moment";
  }
};