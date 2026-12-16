import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The type ramp in globals.css sets font sizes: merged with text-xl and friends, never with text colours.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["display-2xl","display-xl","display-lg","display-md","headline-lg","headline","title","body-lg","body","body-sm","label","eyebrow","headline-md","body-md","label-sm"] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
