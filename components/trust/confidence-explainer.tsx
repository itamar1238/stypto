import { Text, Tooltip } from "@/components/ui";

interface ConfidenceExplainerProps {
  confidence: number;
}

export function ConfidenceExplainer({ confidence }: ConfidenceExplainerProps) {
  const percentage = Math.round(confidence * 100);
  const level = getConfidenceLevel(confidence);

  return (
    <Tooltip
      content={
        <div className="max-w-xs space-y-1">
          <Text variant="body" className="text-xs font-semibold">
            Confidence: {percentage}%
          </Text>
          <Text variant="body" className="text-xs">
            {getConfidenceExplanation(confidence)}
          </Text>
        </div>
      }
    >
      <div className="inline-flex items-center gap-2">
        <Text variant="numeric">{percentage}%</Text>
        <Text variant="body" color="muted" className="text-xs">
          {level}
        </Text>
      </div>
    </Tooltip>
  );
}

function getConfidenceLevel(confidence: number): string {
  if (confidence >= 0.8) return "High";
  if (confidence >= 0.6) return "Medium";
  if (confidence >= 0.4) return "Low";
  return "Very Low";
}

function getConfidenceExplanation(confidence: number): string {
  if (confidence >= 0.8) {
    return "Strong signal based on multiple confirming indicators and stable market conditions.";
  }
  if (confidence >= 0.6) {
    return "Moderate signal with some supporting indicators, but market conditions show mixed signals.";
  }
  if (confidence >= 0.4) {
    return "Weak signal with limited supporting data or conflicting market conditions.";
  }
  return "Minimal confidence due to high uncertainty, limited data, or highly volatile conditions.";
}
