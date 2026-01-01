
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

// Fix: Initialize with the API key directly from process.env as required by SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (
  messages: Message[], 
  onChunk: (chunk: string) => void,
  onGrounding: (urls: Array<{ title: string; uri: string }>) => void
) => {
  try {
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Fix: Using 'gemini-3-pro-preview' for complex coding and reasoning tasks like Firebase engineering
    const response = await ai.models.generateContentStream({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: messages[messages.length - 1].content }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      }
    });

    let fullText = '';
    for await (const chunk of response) {
      // Fix: Access the extracted string output via the .text property (do not call it as a method)
      const text = chunk.text;
      if (text) {
        fullText += text;
        onChunk(text);
      }
      
      // Fix: Extract grounding metadata if available to satisfy Google Search grounding requirements
      const chunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const urls = chunks
          .filter(c => c.web)
          .map(c => ({ title: c.web?.title || 'Source', uri: c.web?.uri || '' }))
          .filter(c => c.uri);
        if (urls.length > 0) onGrounding(urls);
      }
    }

    return fullText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};