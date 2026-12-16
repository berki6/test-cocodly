"use client";

import { Toaster as SonnerToaster, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof SonnerToaster>;

function Toaster({ ...props }: ToasterProps) {
  return (
    <SonnerToaster
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast flex w-full items-center gap-2 rounded-md border border-foreground/10 bg-[color:var(--surface,var(--background))] p-4 text-[color:var(--foreground)] shadow-lg",
          description: "text-sm text-foreground/70",
          actionButton:
            "inline-flex h-8 items-center rounded-md bg-[color:var(--primary)] px-3 text-xs font-medium text-white",
          cancelButton:
            "inline-flex h-8 items-center rounded-md bg-foreground/10 px-3 text-xs font-medium text-[color:var(--foreground)]",
          error: "border-red-500/30",
          success: "border-emerald-500/30",
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
