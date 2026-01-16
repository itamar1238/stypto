/**
 * AI Prompt Templates
 *
 * Structured prompts for generating explainable insights.
 * Never claim certainty or promise returns.
 */

export interface AssetContext {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  volume24h: number;
  marketCap: number;
}

export function buildInsightPrompt(context: AssetContext): string {
  return `You are a cryptocurrency market analyst. Analyze the following asset and provide a structured assessment.

Asset: ${context.name} (${context.symbol})
Current Price: $${context.price.toLocaleString()}
24h Change: ${context.percentChange24h.toFixed(2)}%
24h Volume: $${context.volume24h.toLocaleString()}
Market Cap: $${context.marketCap.toLocaleString()}

Provide your analysis in the following JSON format:
{
  "signal": "buy" | "hold" | "sell",
  "confidence": <number between 0 and 1>,
  "reasoning": [
    "<concise point about technical indicators>",
    "<concise point about market conditions>",
    "<concise point about volume or momentum>"
  ],
  "riskFactors": [
    "<specific risk consideration>",
    "<specific risk consideration>"
  ]
}

Rules:
- Be factual and data-driven
- Never promise returns
- Never claim certainty
- Each reasoning point should be 1 sentence max
- Confidence should reflect data quality and market conditions
- Risk factors should be specific and actionable

Output only valid JSON. No additional text.`;
}

export const SYSTEM_PROMPT = `You are a cryptocurrency market analyst providing educational insights. You never make financial predictions, promise returns, or claim certainty. Your role is to analyze data and provide reasoned assessments while acknowledging inherent market risks.`;
