import * as React from "react";

function joinClassNames(...parts: Array<string | undefined | null | false>): string {
  return parts.filter(Boolean).join(" ");
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={joinClassNames("text-sm font-medium text-[color:var(--foreground)]/80", className)} {...props} />;
}
