"use client";

import React from "react";
import Link from "next/link";
import { Wrench, Phone, Mail, MapPin } from "lucide-react";

export function HomeFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[color:var(--primary)] text-[color:var(--secondary)] pt-16 lg:pt-[var(--space-xl)] pb-8 relative overflow-hidden">
      {/* Subtle industrial texture overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top: Typographic Sign-off & Branding */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[color:color-mix(in_srgb,var(--secondary)_20%,transparent)] pb-[var(--space-lg)] mb-[var(--space-lg)]">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-8 h-8 text-[color:var(--accent)]" />
              <span className="font-bold tracking-widest uppercase text-[color:var(--accent)] text-sm">
                Austin, Texas
              </span>
            </div>
            <h2 
              data-editable-id="footer-brand-name"
              className="font-[family-name:var(--display-font)] text-4xl sm:text-5xl md:text-6xl text-white leading-none"
            >
              Leaky Pipes Plumbing
            </h2>
          </div>
          
          <div className="mt-8 md:mt-0">
            <a 
              href="tel:+15550123456"
              className="inline-flex items-center justify-center gap-2 bg-[color:var(--accent)] text-white font-bold py-3 px-6 rounded-[var(--radius-sm)] hover:bg-white hover:text-[color:var(--primary)] transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>

        {/* Middle: Sitemap Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-[var(--space-xl)] mb-[var(--space-xl)]">
          
          <div className="flex flex-col gap-[var(--space-sm)]">
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Our Services</h3>
            <Link href="#services" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              Clogged Drains
            </Link>
            <Link href="#services" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              Leak Detection & Repair
            </Link>
            <Link href="#services" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              24/7 Emergency Plumbing
            </Link>
            <Link href="#services" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              Water Heater Installation
            </Link>
          </div>

          <div className="flex flex-col gap-[var(--space-sm)]">
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Company</h3>
            <Link href="#about" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              About Us
            </Link>
            <Link href="#contact" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              Contact & Scheduling
            </Link>
            <Link href="#" className="hover:text-[color:var(--accent)] transition-colors opacity-80 hover:opacity-100">
              Service Areas
            </Link>
          </div>

          <div className="flex flex-col gap-[var(--space-sm)] lg:col-span-2">
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Contact Info</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 opacity-80">
                <MapPin className="w-5 h-5 text-[color:var(--accent)] shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">
                  Serving the greater<br />
                  Austin, Texas area<br />
                  Travis County
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a href="tel:+15550123456" className="flex items-center gap-3 opacity-80 hover:opacity-100 hover:text-[color:var(--accent)] transition-colors">
                  <Phone className="w-5 h-5 text-[color:var(--accent)] shrink-0" />
                  <span className="text-sm">(512) 555-0199</span>
                </a>
                <a href="mailto:dispatch@leakypipesaustin.com" className="flex items-center gap-3 opacity-80 hover:opacity-100 hover:text-[color:var(--accent)] transition-colors">
                  <Mail className="w-5 h-5 text-[color:var(--accent)] shrink-0" />
                  <span className="text-sm">dispatch@leakypipesaustin.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom: Copyright & Legal */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[color:color-mix(in_srgb,var(--secondary)_10%,transparent)] text-xs opacity-60">
          <p data-editable-id="footer-copyright">
            &copy; {currentYear} Leaky Pipes Plumbing. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">License #PLB-12345</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
