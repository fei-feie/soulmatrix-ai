
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserInput, AnalysisResult } from "../types";

const MODEL_TEXT = "gemini-2.5-flash";
const MODEL_IMAGE = "gemini-2.5-flash-image";

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    vector: {
      type: Type.OBJECT,
      properties: {
        Extraversion: { type: Type.NUMBER },
        Neuroticism: { type: Type.NUMBER },
        Conscientiousness: { type: Type.NUMBER },
        Openness: { type: Type.NUMBER },
        Agreeableness: { type: Type.NUMBER },
        Drive: { type: Type.NUMBER },
        Risk: { type: Type.NUMBER },
        SocialBond: { type: Type.NUMBER },
        IntuitionLogic: { type: Type.NUMBER },
        StabilityVariance: { type: Type.NUMBER },
        FundamentalDrive: { type: Type.NUMBER },
        TarotEnergy: { type: Type.NUMBER },
      },
      required: ["Extraversion", "Neuroticism", "Conscientiousness", "Openness", "Agreeableness", "Drive", "Risk", "SocialBond", "IntuitionLogic", "StabilityVariance", "FundamentalDrive", "TarotEnergy"]
    },
    archetype: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        title: { type: Type.STRING },
        guardianPower: { type: Type.STRING },
        shadowSide: { type: Type.STRING },
        gift: { type: Type.STRING },
        challenge: { type: Type.STRING },
        symbol: { type: Type.STRING },
        theme2025: { type: Type.STRING },
      },
      required: ["name", "title", "guardianPower", "shadowSide", "gift", "challenge", "symbol", "theme2025"]
    },
    summary: {
      type: Type.OBJECT,
      properties: {
        core: { type: Type.STRING },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        challenges: { type: Type.ARRAY, items: { type: Type.STRING } },
        contradiction: { type: Type.STRING },
        tags: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["core", "strengths", "challenges", "contradiction", "tags"]
    },
    reports: {
      type: Type.OBJECT,
      properties: {
        love: { 
          type: Type.OBJECT,
          properties: {
            insight: { type: Type.STRING },
            advice: { type: Type.ARRAY, items: { type: Type.STRING } },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER }
          },
          required: ["insight", "advice", "keywords", "score"]
        },
        career: { 
           type: Type.OBJECT,
           properties: {
            insight: { type: Type.STRING },
            advice: { type: Type.ARRAY, items: { type: Type.STRING } },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER }
           },
           required: ["insight", "advice", "keywords", "score"]
        },
        social: { 
           type: Type.OBJECT,
           properties: {
            insight: { type: Type.STRING },
            advice: { type: Type.ARRAY, items: { type: Type.STRING } },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER }
           },
           required: ["insight", "advice", "keywords", "score"]
        },
        health: { 
           type: Type.OBJECT,
           properties: {
            insight: { type: Type.STRING },
            advice: { type: Type.ARRAY, items: { type: Type.STRING } },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER }
           },
           required: ["insight", "advice", "keywords", "score"]
        },
        tarot: {
          type: Type.OBJECT,
          properties: {
            reading: { type: Type.STRING },
            past: { type: Type.STRING },
            present: { type: Type.STRING },
            future: { type: Type.STRING },
            action: { type: Type.STRING },
          },
          required: ["reading", "past", "present", "future", "action"]
        },
      },
      required: ["love", "career", "social", "health", "tarot"]
    },
    aiImagePrompt: { type: Type.STRING }
  },
  required: ["vector", "archetype", "summary", "reports", "aiImagePrompt"]
};

async function generateSoulImage(ai: GoogleGenAI, prompt: string): Promise<string | undefined> {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_IMAGE,
      contents: {
        parts: [{ text: prompt + " masterpiece, high quality, 8k, mysterious, fantasy art style" }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  } catch (e) {
    console.error("Image generation failed", e);
    return undefined; // Fallback to no image if generation fails
  }
}

export const generateAnalysis = async (input: UserInput): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const SYSTEM_INSTRUCTION = `
    You are the "SoulMatrix High-Dimensional Oracle", an advanced AI fusing Jungian psychology, Western Astrology, Chinese WuXing, and Tarot.
    
    Output Language: ${input.language === 'zh' ? "CHINESE (Simplified)" : "ENGLISH"}.
    
    YOUR GOAL: Generate a highly specific, "scary accurate", and aesthetically beautiful soul analysis.
    
    DATA FUSION RULES:
    1. **Input Synthesis**: Combine the user's Zodiac sign (derived from date) + MBTI (if given) + Tarot selection.
    2. **The 12D Vector**: Estimate the 12 dimensions based on this synthesis.
    3. **Soul Archetype**: Create a Title (e.g., "The Void Walker", "The Solar Architect"). 'theme2025' must be a prophetic concept.
    4. **Detailed Reports**:
       - **Insight**: Deep psychological paragraph (60-80 words).
       - **Advice**: 3 concrete, actionable bullet points.
       - **Keywords**: 2-3 mood setting words.
       - **Score**: 0-100 rating.
    5. **Tarot Reading**: Interpret the 3 cards as Past/Present/Future.
    
    IMPORTANT: "aiImagePrompt" must be a high-quality prompt for an AI image generator. 
    It should describe a character portrait that embodies their "Soul Archetype" and "Symbol".
    Include style details: "ethereal, double exposure, obsidian and gold, cinematic lighting".
  `;

  const prompt = `
    User Profile:
    Name: ${input.name}
    Gender: ${input.gender}
    Birth Date: ${input.birthDate}
    Birth Time: ${input.birthTime || "Unknown"}
    MBTI: ${input.mbti || "Unknown"}
    Question: ${input.tarotQuestion || "General Life Path"}
    Selected Tarot Cards: ${input.selectedTarotCards.join(", ")}
    
    Generate the full analysis JSON.
  `;

  try {
    // 1. Generate Text Analysis
    const response = await ai.models.generateContent({
      model: MODEL_TEXT,
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      }
    });

    const text = response?.text;
    if (!text) throw new Error("No text in response");
    
    const result = JSON.parse(text) as AnalysisResult;

    // 2. Generate Image based on the prompt from Step 1
    // We do this here so the user gets the complete package at once
    if (result.aiImagePrompt) {
      console.log("Generating avatar with prompt:", result.aiImagePrompt);
      const imageUrl = await generateSoulImage(ai, result.aiImagePrompt);
      result.generatedImage = imageUrl;
    }
    
    return result;
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
