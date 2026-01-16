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
  let classes = "";

  // Add variant styles
  if (variant === "display") {
    classes +=
      "text-3xl sm:text-4xl leading-tight font-semibold tracking-tight";
  } else if (variant === "bodyLarge") {
    classes += "text-base leading-relaxed font-normal";
  } else if (variant === "body") {
    classes += "text-sm leading-normal font-normal";
  } else if (variant === "numeric") {
    classes += "font-mono font-medium tracking-tight tabular-nums";
  } else if (variant === "label") {
    classes += "text-xs leading-tight font-medium tracking-wide uppercase";
  }

  // Add color styles
  if (color === "foreground") {
    classes += " text-foreground";
  } else if (color === "muted") {
    classes += " text-muted";
  } else if (color === "positive") {
    classes += " text-positive";
  } else if (color === "negative") {
    classes += " text-negative";
  }

  // Add custom className if provided
  if (className) {
    classes += " " + className;
  }

  return <Component className={classes} {...props} />;
}

export type { TextProps };
