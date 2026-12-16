import * as React from "react";

type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

function joinClassNames(...parts: Array<string | undefined | null | false>): string {
  return parts.filter(Boolean).join(" ");
}

function variantClasses(variant: ButtonVariant): string {
  switch (variant) {
    case "secondary":
      return "bg-[color:var(--foreground)]/10 text-[color:var(--foreground)] hover:bg-[color:var(--foreground)]/15";
    case "outline":
      return "border border-[color:var(--foreground)]/20 bg-[color:var(--surface,_#fff)] text-[color:var(--foreground)] hover:bg-[color:var(--foreground)]/5";
    case "ghost":
      return "bg-transparent text-[color:var(--foreground)] hover:bg-[color:var(--foreground)]/10";
    case "link":
      return "bg-transparent text-[color:var(--primary)] underline-offset-4 hover:underline";
    default:
      return "bg-[color:var(--primary)] text-white hover:opacity-95";
  }
}

function sizeClasses(size: ButtonSize): string {
  switch (size) {
    case "sm":
      return "h-8 px-3 text-xs";
    case "lg":
      return "h-11 px-8 text-base";
    case "icon":
      return "h-10 w-10 p-0";
    default:
      return "h-10 px-4 py-2 text-sm";
  }
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={joinClassNames(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]/40 disabled:pointer-events-none disabled:opacity-50",
          variantClasses(variant),
          sizeClasses(size),
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
