import { Text, Divider } from "@/components/ui";

interface AIProvenanceProps {
  modelVersion: string;
  generatedAt: Date;
  inputData: {
    price: number;
    percentChange24h: number;
    volume24h: number;
    marketCap: number;
  };
}

export function AIProvenance({
  modelVersion,
  generatedAt,
  inputData,
}: AIProvenanceProps) {
  return (
    <div className="space-y-3">
      <div>
        <Text variant="label" color="muted" className="mb-2">
          Analysis Details
        </Text>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              Model
            </Text>
            <Text variant="body" className="text-sm">
              {modelVersion}
            </Text>
          </div>
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              Generated
            </Text>
            <Text variant="body" className="text-sm">
              {formatTimestamp(generatedAt)}
            </Text>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <Text variant="label" color="muted" className="mb-2">
          Input Data Snapshot
        </Text>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              Price
            </Text>
            <Text variant="numeric" className="text-sm">
              $
              {inputData.price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </div>
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              24h Change
            </Text>
            <Text
              variant="numeric"
              color={
                inputData.percentChange24h > 0
                  ? "positive"
                  : inputData.percentChange24h < 0
                  ? "negative"
                  : "muted"
              }
              className="text-sm"
            >
              {inputData.percentChange24h > 0 ? "+" : ""}
              {inputData.percentChange24h.toFixed(2)}%
            </Text>
          </div>
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              Volume
            </Text>
            <Text variant="numeric" className="text-sm">
              ${(inputData.volume24h / 1_000_000).toFixed(2)}M
            </Text>
          </div>
          <div className="flex items-center justify-between">
            <Text variant="body" color="muted" className="text-sm">
              Market Cap
            </Text>
            <Text variant="numeric" className="text-sm">
              ${(inputData.marketCap / 1_000_000_000).toFixed(2)}B
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)} hr ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
