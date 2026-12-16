"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

export function HomeNavbar() {
  return (
    <nav 
      data-editable-id="home-navbar-1"
      className="relative w-full border-b border-[color:var(--secondary)] bg-[color:var(--surface)] text-[color:var(--foreground)] z-50"
    >
      <div className="max-w-7xl mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)]">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-[var(--space-lg)]">
            <Link href="/" className="flex items-center gap-[var(--space-sm)]">
              <span className="font-[family-name:var(--display-font)] text-xl font-bold tracking-tight text-[color:var(--primary)]" data-editable-id="nav-logo">
                Leaky Pipes Plumbing
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-[var(--space-xs)] text-sm font-medium text-[color:color-mix(in_srgb,var(--primary)_70%,transparent)] border-l border-[color:var(--secondary)] pl-[var(--space-lg)]">
              <MapPin className="w-4 h-4" />
              <span data-editable-id="nav-location">Austin, Texas</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-[var(--space-xl)] text-sm font-medium">
            <Link href="#services" className="hover:text-[color:var(--accent)] transition-colors" data-editable-id="nav-link-1">Services</Link>
            <Link href="#about" className="hover:text-[color:var(--accent)] transition-colors" data-editable-id="nav-link-2">About</Link>
            <Link href="#contact" className="hover:text-[color:var(--accent)] transition-colors" data-editable-id="nav-link-3">Contact</Link>
          </div>

          <div className="flex items-center">
            <a 
              href="tel:+1234567890" 
              className="flex items-center gap-[var(--space-xs)] bg-[color:var(--accent)] text-[color:var(--surface)] px-[var(--space-md)] py-[var(--space-sm)] rounded-[var(--radius-sm)] font-bold hover:opacity-90 transition-opacity"
              data-editable-id="nav-cta"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}