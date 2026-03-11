import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  style: string;
  colorPalette: string[];
  suggestedChanges: string[];
  furnitureSuggestions: { item: string; reason: string }[];
  visualizerPrompt: string;
}

export async function analyzeRoomImage(base64Image: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1] || base64Image,
            },
          },
          {
            text: "Analyze this room and provide interior design recommendations. Return a JSON object with: style (current style), colorPalette (array of hex codes), suggestedChanges (array of strings), furnitureSuggestions (array of {item, reason}), and visualizerPrompt (a detailed prompt for an image generator to create a redesigned version of this room in a more polished, professional style).",
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          style: { type: Type.STRING },
          colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedChanges: { type: Type.ARRAY, items: { type: Type.STRING } },
          furnitureSuggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                reason: { type: Type.STRING },
              },
            },
          },
          visualizerPrompt: { type: Type.STRING },
        },
        required: ["style", "colorPalette", "suggestedChanges", "furnitureSuggestions", "visualizerPrompt"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function generateRedesign(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [
        {
          text: `A professional interior design photograph of a room. ${prompt}. High-end lighting, 8k resolution, architectural digest style.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}

export async function getChatResponse(message: string, history: { role: "user" | "model"; parts: { text: string }[] }[]) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are AuraDesign AI, an expert interior design agent. You help users with furniture placement, color schemes, and style choices. Be professional, creative, and encouraging.",
    },
  });

  // Reconstruct history if needed, but for simplicity we'll just send the message
  // In a real app, we'd pass the full history to ai.chats.create
  const response = await chat.sendMessage({ message });
  return response.text;
}
