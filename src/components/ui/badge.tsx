import * as React from "react";

function joinClassNames(...parts: Array<string | undefined | null | false>): string {
  return parts.filter(Boolean).join(" ");
}

export function Badge({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "secondary" }) {
  const styles = variant === "secondary"
    ? "bg-[color:var(--foreground)]/10 text-[color:var(--foreground)]"
    : "bg-[color:var(--primary)]/15 text-[color:var(--primary)]";
  return <span className={joinClassNames("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", styles, className)} {...props} />;
}
