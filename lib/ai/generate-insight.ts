import { AssetContext, buildInsightPrompt, SYSTEM_PROMPT } from "./prompts";

/**
 * AI Insight Structure
 *
 * Matches the required output format with explainability.
 */
export interface AIInsightOutput {
  signal: "buy" | "hold" | "sell";
  confidence: number;
  reasoning: string[];
  riskFactors: string[];
}

/**
 * Generate AI insight using external LLM API
 *
 * Server-side only. Never exposed to client.
 *
 * @param context Asset market data context
 * @returns Structured AI insight
 */
export async function generateInsight(
  context: AssetContext
): Promise<AIInsightOutput> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable not configured");
  }

  const prompt = buildInsightPrompt(context);

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No content in OpenAI response");
    }

    const insight: AIInsightOutput = JSON.parse(content);

    // Validate output structure
    if (
      !insight.signal ||
      typeof insight.confidence !== "number" ||
      !Array.isArray(insight.reasoning) ||
      !Array.isArray(insight.riskFactors)
    ) {
      throw new Error("Invalid insight structure returned from AI");
    }

    // Enforce confidence bounds
    insight.confidence = Math.max(0, Math.min(1, insight.confidence));

    return insight;
  } catch (error) {
    console.error("Error generating AI insight:", error);
    throw error;
  }
}

export const MODEL_VERSION = "gpt-4o-mini-2024-07-18";
