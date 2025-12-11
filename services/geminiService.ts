import { GoogleGenAI } from "@google/genai";
import { GenerationRequest, UsageStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates creative text based on the user's selection.
 */
export const generateCreativeText = async (request: GenerationRequest): Promise<{ text: string; stats: UsageStats }> => {
  const startTime = performance.now();
  try {
    const prompt = `
      You are a creative writing assistant. 
      Write a ${request.theme.name} piece.
      
      Requirements:
      - Theme: ${request.theme.name}
      - Context provided by user: "${request.context}"
      - Length: ${request.length}
      
      Please format the output nicely with paragraphs. Do not include a preamble like "Here is your story". Just the content.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const endTime = performance.now();
    const usage = response.usageMetadata || {};

    const stats: UsageStats = {
      durationMs: Math.round(endTime - startTime),
      promptTokens: usage.promptTokenCount || 0,
      responseTokens: usage.candidatesTokenCount || 0,
      totalTokens: usage.totalTokenCount || 0
    };

    return { 
      text: response.text || "No text generated.",
      stats 
    };
  } catch (error) {
    console.error("Error generating text:", error);
    throw new Error("Failed to generate text content.");
  }
};

/**
 * Generates an image representing the creative writing piece.
 */
export const generateCreativeImage = async (request: GenerationRequest): Promise<{ imageUrl: string | undefined; durationMs: number }> => {
  const startTime = performance.now();
  try {
    const imagePrompt = `
      Digital art, cinematic lighting, highly detailed. 
      Theme: ${request.theme.name}.
      Based on the following story/text:
      "${request.context}"
      
      Create a vivid visual representation of the main scene, characters, or atmosphere described in the text above.
      Style: Matches the mood of a ${request.theme.name} story.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: imagePrompt,
      config: {
        imageConfig: {
          aspectRatio: "16:9" // Landscape for web layout
        }
      }
    });

    const endTime = performance.now();
    const durationMs = Math.round(endTime - startTime);

    // Iterate through parts to find the image data
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          return { 
            imageUrl: `data:image/png;base64,${base64EncodeString}`,
            durationMs
          };
        }
      }
    }
    
    return { imageUrl: undefined, durationMs };
  } catch (error) {
    console.error("Error generating image:", error);
    // We do not throw here to allow the text to be shown even if image fails
    return { imageUrl: undefined, durationMs: Math.round(performance.now() - startTime) }; 
  }
};