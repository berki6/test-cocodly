import * as React from "react";

function joinClassNames(...parts: Array<string | undefined | null | false>): string {
  return parts.filter(Boolean).join(" ");
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={joinClassNames(
        "flex h-10 w-full rounded-lg border border-[color:var(--foreground)]/20 bg-[color:var(--surface,_#fff)] px-3 py-2 text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--foreground)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]/40 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
