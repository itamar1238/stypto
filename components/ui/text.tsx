import { ComponentPropsWithoutRef } from "react";

type TextVariant = "display" | "body" | "bodyLarge" | "numeric" | "label";
type TextColor = "foreground" | "muted" | "positive" | "negative";

interface TextProps extends ComponentPropsWithoutRef<"span"> {
  variant?: TextVariant;
  color?: TextColor;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3";
}

export function Text({
  variant = "body",
  color = "foreground",
  as: Component = "span",
  className = "",
  ...props
}: TextProps) {
  const variantStyles: Record<TextVariant, string> = {
    display: "text-[2rem] leading-[2.5rem] font-semibold tracking-tight",
    body: "text-sm leading-6 font-normal",
    bodyLarge: "text-base leading-7 font-normal",
    numeric: "font-mono font-medium tracking-tight tabular-nums",
    label: "text-xs leading-4 font-medium tracking-wide uppercase",
  };

  const colorStyles: Record<TextColor, string> = {
    foreground: "text-foreground",
    muted: "text-muted",
    positive: "text-[var(--positive)]",
    negative: "text-[var(--negative)]",
  };

  return (
    <Component
      className={`${variantStyles[variant]} ${colorStyles[color]} ${className}`}
      {...props}
    />
  );
}

export type { TextProps };
