import { Card, Text, Divider } from "@/components/ui";

export function InsightsSection() {
  return (
    <section>
      <div className="mb-4">
        <Text variant="label" color="muted">
          Insights
        </Text>
      </div>
      <div className="space-y-4">
        <Card>
          <Text variant="body" color="muted">
            No insights available
          </Text>
        </Card>
      </div>
    </section>
  );
}
