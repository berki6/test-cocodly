"use client";

import { decorativeLayerClass } from "@/components/cocodly/motion";

export type CocodlyAmbientCanvasProps = {
  className?: string;
};

/** Static CSS decorative layer (particles via Tailwind animate-* on child elements). */
export function CocodlyAmbientCanvas({ className = "" }: CocodlyAmbientCanvasProps) {
  return (
    <div
      className={`${decorativeLayerClass} overflow-hidden ${className}`.trim()}
      aria-hidden
    >
      <div className="absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-pink-200/50 animate-pulse" />
      <div className="absolute left-[72%] top-[28%] h-3 w-3 rounded-full bg-purple-200/40 animate-pulse [animation-delay:400ms]" />
      <div className="absolute left-[44%] top-[62%] h-2 w-2 rounded-full bg-rose-200/45 animate-pulse [animation-delay:800ms]" />
    </div>
  );
}
