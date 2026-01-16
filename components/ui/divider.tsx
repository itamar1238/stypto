import { ComponentPropsWithoutRef, forwardRef } from "react";

type DividerOrientation = "horizontal" | "vertical";

interface DividerProps extends ComponentPropsWithoutRef<"div"> {
  orientation?: DividerOrientation;
}

const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", className = "", ...props }, ref) => {
    const baseStyles = "bg-border";

    const orientationStyles: Record<DividerOrientation, string> = {
      horizontal: "h-px w-full",
      vertical: "w-px h-full",
    };

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={`${baseStyles} ${orientationStyles[orientation]} ${className}`}
        {...props}
      />
    );
  }
);

Divider.displayName = "Divider";

export { Divider };
export type { DividerProps };
