import "./globals.css";
import { CocodlyMotionProvider } from "@/components/cocodly/motion";
import { CocodlyPreviewBridge, CocodlyPreviewPaintNotifier } from "@/components/CocodlyPreviewBridge";

import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://example.com"))),
  title: {
    default: "Leaky Pipes Plumbing",
    template: "%s | Leaky Pipes Plumbing",
  },
  description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
  icons: { icon: "https://www.cocodly.com/favicon.ico" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Leaky Pipes Plumbing",
    title: "Leaky Pipes Plumbing",
    description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
    images: [{ url: "https://www.cocodly.com/opengraph.png", width: 1200, height: 630, alt: "Leaky Pipes Plumbing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaky Pipes Plumbing",
    description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
    images: ["https://www.cocodly.com/opengraph.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen min-h-[100dvh] w-full overflow-x-hidden" suppressHydrationWarning>
        <CocodlyPreviewBridge />
        <CocodlyPreviewPaintNotifier>
          <CocodlyMotionProvider>{children}</CocodlyMotionProvider>
        </CocodlyPreviewPaintNotifier>
      </body>
    </html>
  );
}
