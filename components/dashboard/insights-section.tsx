import { Card, Text, Divider } from "@/components/ui";

interface Insight {
  assetSymbol: string;
  signal: "bullish" | "neutral" | "bearish";
  confidence: number;
  reasoning: string;
  generatedAt: Date;
}

interface InsightsSectionProps {
  insights: Insight[];
}

export function InsightsSection({ insights }: InsightsSectionProps) {
  return (
    <section>
      <div className="mb-4">
        <Text variant="label" color="muted">
          Recent Insights
        </Text>
      </div>

      {insights.length === 0 ? (
        <Card>
          <Text variant="body" color="muted">
            No insights available
          </Text>
        </Card>
      ) : (
        <div className="space-y-3">
          {insights.map((insight, index) => (
            <Card key={index} padding="md">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Text variant="bodyLarge" className="font-semibold">
                    {insight.assetSymbol}
                  </Text>
                  <Text variant="numeric" className="text-sm">
                    {Math.round(insight.confidence * 100)}%
                  </Text>
                </div>

                <div className="flex items-center gap-2">
                  <Text variant="label" color="muted">
                    Signal
                  </Text>
                  <Text
                    variant="body"
                    color={
                      insight.signal === "bullish"
                        ? "positive"
                        : insight.signal === "bearish"
                        ? "negative"
                        : "muted"
                    }
                    className="capitalize"
                  >
                    {insight.signal}
                  </Text>
                </div>

                <Divider />

                <div className="space-y-1">
                  <Text variant="body" className="text-sm">
                    {insight.reasoning}
                  </Text>
                </div>

                <Text variant="body" color="muted" className="text-xs">
                  {formatTimeAgo(insight.generatedAt)}
                </Text>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
