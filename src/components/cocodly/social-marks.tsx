"use client";

import type { SVGProps } from "react";

export type SocialMarkProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  strokeWidth?: number | string;
};

function Mark({
  size = 24,
  strokeWidth = 2,
  className,
  children,
  ...props
}: SocialMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Instagram(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </Mark>
  );
}

export function Facebook(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </Mark>
  );
}

export function Youtube(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </Mark>
  );
}
export const YouTube = Youtube;

export function Tiktok(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </Mark>
  );
}
export const TikTok = Tiktok;

export function Threads(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M19 7.5c-1.2-2.3-3.7-3.5-7-3.5-5 0-8 3.1-8 8s3 8 8 8c3.6 0 6.2-1.5 7-4" />
      <path d="M10.1 9.7c1.8-1.3 5.2-.4 5.2 2.4 0 2.6-2.4 3.5-4.3 3.5-2.2 0-3.5-1.2-3.5-2.8 0-3.4 6.8-3.2 6.8.4 0 1.2-.6 2-1.7 2" />
    </Mark>
  );
}

export function Pinterest(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20c1.2-2.2 1.5-3.5 2-6 .4 1.2 1.6 2 3 2 3.1 0 5-2.5 5-5.6C18 7.2 15.5 5 12.1 5 8 5 6 8 6 11.2c0 1.8.9 3.4 2.3 3.4.4 0 .7-.2.7-.6 0-.3-.2-.6-.3-1C8.4 12 8 11 8 10c0-2 1.6-3.7 4-3.7 2.2 0 3.5 1.5 3.5 3.6 0 2.4-1 4.1-2.5 4.1-.8 0-1.4-.6-1.2-1.4l.5-2.1c.1-.5 0-1-.6-1-.6 0-1.1.6-1.1 1.4 0 .5.2 1 .4 1.5L10 18" />
    </Mark>
  );
}

export function Whatsapp(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M3 21 4.5 16A9 9 0 1 1 8 20Z" />
      <path d="M8.5 9.5c.3-1 1.2-1 1.5-.1l.5 1.1c.2.4.1.8-.2 1.1l-.4.4c.5 1 1.4 1.9 2.4 2.4l.4-.4c.3-.3.7-.4 1.1-.2l1.1.5c.9.3.9 1.2-.1 1.5-.8.3-2.3.2-4.2-.8-2-1.1-3.3-2.8-3.8-4.5-.4-1.3-.2-2.4.2-3Z" />
    </Mark>
  );
}
export const WhatsApp = Whatsapp;

export function Discord(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M7 17.5c-1.2 0-2.4-.4-3.4-1 0 0 1.3-5.4 6.4-7.2 2-.7 3.9-.7 5.8 0 5.1 1.8 6.4 7.2 6.4 7.2-1 .6-2.2 1-3.4 1" />
      <path d="M9 14.5c.3 1.2.6 1.8 1.2 2.3M15 14.5c-.3 1.2-.6 1.8-1.2 2.3" />
      <circle cx="9.5" cy="12.2" r=".8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12.2" r=".8" fill="currentColor" stroke="none" />
    </Mark>
  );
}

export function Snapchat(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M12 4c2.8 0 4.5 2 4.5 4.4 0 1.2.4 1.8 1.2 2.1.8.4 1.3 1 .3 1.6-.7.4-.2 1 .4 1.3 1 .5.8 1.4-.3 1.7-1.2.3-2 .8-2.2 1.6-.3 1-1.6 1.8-3.9 1.8s-3.6-.8-3.9-1.8c-.2-.8-1-1.3-2.2-1.6-1.1-.3-1.3-1.2-.3-1.7.6-.3 1.1-.9.4-1.3-1-.6-.5-1.2.3-1.6.8-.3 1.2-.9 1.2-2.1C7.5 6 9.2 4 12 4Z" />
    </Mark>
  );
}

export function Twitter(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </Mark>
  );
}

export function Github(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </Mark>
  );
}

export function Linkedin(props: SocialMarkProps) {
  return (
    <Mark {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </Mark>
  );
}
