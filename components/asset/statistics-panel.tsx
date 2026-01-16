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
    <section className="mb-10">
      <Card padding="md">
        <div className="grid grid-cols-3 gap-8">
          <div>
            <Text variant="body" color="muted" className="mb-1.5 text-xs">
              Market cap
            </Text>
            <Text variant="numeric" className="text-base">
              ${(marketCap / 1_000_000_000).toFixed(2)}B
            </Text>
          </div>
          <div>
            <Text variant="body" color="muted" className="mb-1.5 text-xs">
              Volume (24h)
            </Text>
            <Text variant="numeric" className="text-base">
              ${(volume24h / 1_000_000).toFixed(2)}M
            </Text>
          </div>
          <div>
            <Text variant="body" color="muted" className="mb-1.5 text-xs">
              Rank
            </Text>
            <Text variant="numeric" className="text-base">
              #{rank}
            </Text>
          </div>
        </div>
      </Card>
    </section>
  );
}
