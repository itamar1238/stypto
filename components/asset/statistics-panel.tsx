import { Card, Text } from "@/components/ui";

interface StatisticsPanelProps {
  marketCap: number;
  volume24h: number;
  rank: number;
}

export function StatisticsPanel({
  marketCap,
  volume24h,
  rank,
}: StatisticsPanelProps) {
  return (
    <section className="mb-8">
      <div className="mb-4">
        <Text variant="label" color="muted">
          Statistics
        </Text>
      </div>
      <Card>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <Text variant="body" color="muted" className="mb-2">
              Market cap
            </Text>
            <Text variant="numeric" className="text-lg">
              ${(marketCap / 1_000_000_000).toFixed(2)}B
            </Text>
          </div>
          <div>
            <Text variant="body" color="muted" className="mb-2">
              Volume (24h)
            </Text>
            <Text variant="numeric" className="text-lg">
              ${(volume24h / 1_000_000).toFixed(2)}M
            </Text>
          </div>
          <div>
            <Text variant="body" color="muted" className="mb-2">
              Rank
            </Text>
            <Text variant="numeric" className="text-lg">
              #{rank}
            </Text>
          </div>
        </div>
      </Card>
    </section>
  );
}
