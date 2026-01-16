interface MiniChartProps {
  data: number[];
  trend: "up" | "down" | "neutral";
}

export function MiniChart({ data, trend }: MiniChartProps) {
  if (data.length === 0) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = range === 0 ? 50 : 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  const strokeColor =
    trend === "up"
      ? "var(--positive)"
      : trend === "down"
      ? "var(--negative)"
      : "var(--muted)";

  return (
    <div className="h-12 w-full">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <polyline
          points={points}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
