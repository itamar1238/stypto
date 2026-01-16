import { ComponentPropsWithoutRef, forwardRef } from "react";

interface CardProps extends ComponentPropsWithoutRef<"div"> {
  padding?: "none" | "sm" | "md" | "lg";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ padding = "md", className = "", children, ...props }, ref) => {
    let classes =
      "bg-surface border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1";

    // Add padding classes
    if (padding === "none") {
      // No padding
    } else if (padding === "sm") {
      classes += " p-3";
    } else if (padding === "md") {
      classes += " p-4";
    } else if (padding === "lg") {
      classes += " p-6";
    }

    // Add custom className if provided
    if (className) {
      classes += " " + className;
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export { Card };
export type { CardProps };
