import { Card, Text, Divider } from "@/components/ui";

export function WatchlistSection() {
  return (
    <section>
      <div className="mb-4">
        <Text variant="label" color="muted">
          Watchlist
        </Text>
      </div>
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted">
              No assets tracked
            </Text>
          </div>
        </div>
      </Card>
    </section>
  );
}
