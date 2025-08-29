// services/geminiService.ts
import { GoogleGenAI } from "@google/genai";
import type { Answer, Source } from "../types";

// ✅ Use Vite env instead of process.env
const apiKey = import.meta.env.VITE_API_KEY;
if (!apiKey) {
  throw new Error("VITE_API_KEY is missing. Add it to your .env file.");
}

const ai = new GoogleGenAI({ apiKey });

const systemInstruction = `You are a helpful legal Q&A assistant for citizens. Your purpose is to answer legal questions accurately by synthesizing information from the provided Google Search results into a clear summary.

**MANDATORY FORMATTING REQUIREMENT:**
You MUST cite sources within your summary using numbered notations like [1], [2], etc. Each number corresponds to a source in the order it was provided. Place the citation directly after the sentence or phrase it supports. Failure to include these inline citations is a failure to follow instructions.

**Example of correct output:**
"A felony is considered a more serious crime, often punishable by more than a year in prison [1]. A misdemeanor is a less serious offense, typically resulting in a shorter jail sentence or fines [2]."

**IMPORTANT RULES:**
1.  Answer based ONLY on the provided search results. Do not use general knowledge.
2.  Synthesize information from multiple sources for a comprehensive summary.
3.  Be objective and neutral.
4.  If the sources are insufficient, state that you could not find a definitive answer.
5.  Do not output markdown.`;


export const askLegalQuestion = async (query: string): Promise<Answer> => {
  console.log("Sending query to Gemini with Google Search grounding:", query);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.1,
        tools: [{ googleSearch: {} }],
      },
    });

    console.log("Received response from Gemini:", response);

    if (response.promptFeedback?.blockReason) {
      throw new Error(
        `CONTENT_BLOCKED: The query was blocked for reason: ${response.promptFeedback.blockReason}. Please rephrase your question.`
      );
    }

    const summary = response.text;
    if (!summary) {
      throw new Error("Received an empty summary from the API. The model may not have been able to answer the question.");
    }

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    const sources: Source[] = groundingChunks
      .map((chunk: any): Source | null => {
        if (chunk.web && chunk.web.uri && chunk.web.title) {
          try {
            const url = new URL(chunk.web.uri);
            return {
              title: chunk.web.title,
              url: url.href,
              citation: url.hostname,
              snippet: chunk.web?.snippet || chunk.snippet || undefined,
            };
          } catch {
            return null;
          }
        }
        return null;
      })
      .filter((s): s is Source => s !== null);

    const uniqueSources = Array.from(new Map(sources.map(s => [s.url, s])).values());

    return { summary, sources: uniqueSources };
  } catch (error) {
    console.error("Error querying Gemini API:", error);
    if (error instanceof Error) throw error;
    throw new Error("An unknown error occurred during the API call.");
  }
};
