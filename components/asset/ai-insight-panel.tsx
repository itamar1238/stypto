import { Card, Text, Divider } from "@/components/ui";

interface AIInsightPanelProps {
  signal: "bullish" | "bearish" | "neutral";
  confidence: number;
  reasoning: string;
  generatedAt: Date;
  modelVersion: string;
}

export function AIInsightPanel({
  signal,
  confidence,
  reasoning,
  generatedAt,
  modelVersion,
}: AIInsightPanelProps) {
  const signalColor =
    signal === "bullish"
      ? "positive"
      : signal === "bearish"
      ? "negative"
      : "muted";

  const timeAgo = getTimeAgo(generatedAt);

  return (
    <section className="mb-8">
      <div className="mb-4">
        <Text variant="label" color="muted">
          AI Insight
        </Text>
      </div>
      <Card>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <Text variant="body" color="muted" className="mb-1">
                Signal
              </Text>
              <Text
                variant="bodyLarge"
                color={signalColor}
                className="font-semibold capitalize"
              >
                {signal}
              </Text>
            </div>
            <div className="text-right">
              <Text variant="body" color="muted" className="mb-1">
                Confidence
              </Text>
              <Text variant="numeric" className="text-lg">
                {Math.round(confidence * 100)}%
              </Text>
            </div>
          </div>

          <Divider />

          <div>
            <Text variant="body" color="muted" className="mb-2">
              Analysis
            </Text>
            <Text variant="body">{reasoning}</Text>
          </div>

          <Divider />

          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-xs">
              Generated {timeAgo}
            </Text>
            <Text variant="body" color="muted" className="text-xs">
              {modelVersion}
            </Text>
          </div>

          <div className="pt-2">
            <Text variant="body" color="muted" className="text-xs">
              AI analysis is for informational purposes only and should not be
              considered financial advice. Past performance does not guarantee
              future results.
            </Text>
          </div>
        </div>
      </Card>
    </section>
  );
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
