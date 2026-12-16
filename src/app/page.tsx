import { HomeNavbar } from "@/components/custom/home-navbar-1";
import { HomeHeroEmergencyCall } from "@/components/custom/home-hero-emergency-call-2";
import { HomeServicesGrid } from "@/components/custom/home-services-grid-3";
import { HomeAboutUsStory } from "@/components/custom/home-about-us-story-4";
import { ContactLeadForm } from "@/components/custom/home-contact-lead-form-5";
import { HomeFooter } from "@/components/custom/home-footer-6";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaky Pipes Plumbing",
  description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Leaky Pipes Plumbing",
    description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
    type: "website",
    images: [{ url: "https://www.cocodly.com/opengraph.png", width: 1200, height: 630, alt: "Leaky Pipes Plumbing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaky Pipes Plumbing",
    description: "Leaky Pipes Plumbing provides expert emergency plumbing, leak repair, and drain cleaning services for homeowners and businesses throughout Austin, Texas.",
    images: ["https://www.cocodly.com/opengraph.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeNavbar />
      <main className="min-h-screen" data-editable-id="home-root">
        <HomeHeroEmergencyCall />
        <HomeServicesGrid />
        <HomeAboutUsStory />
        <ContactLeadForm />
        <HomeFooter />
      </main>
    </>
  );
}
