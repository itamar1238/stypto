import { Card, Text, Divider } from "@/components/ui";

interface HistoricalInsight {
  signal: "buy" | "hold" | "sell";
  confidence: number;
  reasoning: string[];
  generatedAt: Date;
  modelVersion: string;
}

interface InsightHistoryProps {
  insights: HistoricalInsight[];
}

export function InsightHistory({ insights }: InsightHistoryProps) {
  if (insights.length === 0) {
    return (
      <Card>
        <Text variant="body" color="muted">
          No historical insights available
        </Text>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {insights.map((insight, index) => (
        <Card key={index} padding="md">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <Text
                  variant="body"
                  color={
                    insight.signal === "buy"
                      ? "positive"
                      : insight.signal === "sell"
                      ? "negative"
                      : "muted"
                  }
                  className="font-semibold capitalize"
                >
                  {insight.signal}
                </Text>
                <Text variant="body" color="muted" className="text-xs mt-1">
                  {formatDate(insight.generatedAt)}
                </Text>
              </div>
              <Text variant="numeric" className="text-sm">
                {Math.round(insight.confidence * 100)}%
              </Text>
            </div>

            <Divider />

            <div className="space-y-1">
              {insight.reasoning.map((point, i) => (
                <Text key={i} variant="body" className="text-sm">
                  • {point}
                </Text>
              ))}
            </div>

            <Text variant="body" color="muted" className="text-xs">
              {insight.modelVersion}
            </Text>
          </div>
        </Card>
      ))}
    </div>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diffInDays = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffInDays === 0) {
    return "Today";
  }
  if (diffInDays === 1) {
    return "Yesterday";
  }
  if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}
