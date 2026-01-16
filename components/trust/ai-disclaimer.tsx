import { Text } from "@/components/ui";

interface AIDisclaimerProps {
  variant?: "default" | "compact";
}

export function AIDisclaimer({ variant = "default" }: AIDisclaimerProps) {
  if (variant === "compact") {
    return (
      <Text variant="body" color="muted" className="text-xs">
        AI analysis is for informational purposes only. Not financial advice.
      </Text>
    );
  }

  return (
    <div className="rounded-[var(--radius)] border border-border bg-surface/50 px-3 py-2">
      <Text variant="body" color="muted" className="text-xs leading-relaxed">
        AI-generated insights are for informational and educational purposes
        only. They do not constitute financial advice, investment
        recommendations, or guarantees of future performance. Always conduct
        your own research and consult with qualified financial professionals
        before making investment decisions.
      </Text>
    </div>
  );
}
