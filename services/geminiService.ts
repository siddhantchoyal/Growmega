import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { SimulationResult, StrategyData } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStrategy = async (data: StrategyData): Promise<SimulationResult> => {
  try {
    const prompt = `
      Act as a world-class B2B marketing strategist.
      The user runs a business: "${data.companyName}".
      They target: "${data.targetAudience}".
      Their offer is: "${data.valueProposition}".

      1. Write a high-converting, "mind-blowing" cold email hook (subject line + opening sentence).
      2. Write a short, punchy 100-word cold email body.
      3. Provide a brief ROI analysis (2 sentences max).
      4. Generate hypothetical data for "Projected Leads" over the next 6 months assuming they work with our elite agency "GROWMEGA".
         The data should show an exponential growth curve starting small and skyrocketing.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hook: { type: Type.STRING },
            emailBody: { type: Type.STRING },
            roiAnalysis: { type: Type.STRING },
            projectedLeads: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.STRING },
                  leads: { type: Type.NUMBER },
                },
                required: ['month', 'leads']
              }
            }
          },
          required: ['hook', 'emailBody', 'roiAnalysis', 'projectedLeads']
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text) as SimulationResult;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback data if AI fails
    return {
      hook: "Revolutionize your workflow today",
      emailBody: "I noticed you are looking for growth. We can help.",
      roiAnalysis: "Based on industry standards, expect a 3x ROI.",
      projectedLeads: [
        { month: 'M1', leads: 10 },
        { month: 'M2', leads: 25 },
        { month: 'M3', leads: 50 },
        { month: 'M4', leads: 90 },
        { month: 'M5', leads: 150 },
        { month: 'M6', leads: 250 },
      ]
    };
  }
};