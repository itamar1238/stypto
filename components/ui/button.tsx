import { ComponentPropsWithoutRef, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => {
    // Determine complete class string based on variant and size
    let classes =
      "inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent/30 active:scale-95";

    // Add variant classes
    if (variant === "primary") {
      classes +=
        " bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg";
    } else if (variant === "secondary") {
      classes +=
        " border-2 border-primary bg-surface text-primary hover:bg-primary hover:text-white";
    } else if (variant === "ghost") {
      classes += " hover:bg-primary/10 text-foreground";
    }

    // Add size classes
    if (size === "sm") {
      classes += " h-9 px-4 text-sm rounded-lg";
    } else if (size === "md") {
      classes += " h-11 px-6 text-base rounded-xl";
    }

    // Add custom className if provided
    if (className) {
      classes += " " + className;
    }

    return <button ref={ref} className={classes} {...props} />;
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
