import { ComponentPropsWithoutRef, forwardRef } from "react";

type DividerOrientation = "horizontal" | "vertical";

interface DividerProps extends ComponentPropsWithoutRef<"div"> {
  orientation?: DividerOrientation;
}

const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", className = "", ...props }, ref) => {
    let classes = "bg-border";

    if (orientation === "horizontal") {
      classes += " h-px w-full";
    } else if (orientation === "vertical") {
      classes += " w-px h-full";
    }

    if (className) {
      classes += " " + className;
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={classes}
        {...props}
      />
    );
  }
);

Divider.displayName = "Divider";

export { Divider };
export type { DividerProps };
