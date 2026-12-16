"use client";
import { responsiveImage } from "@/components/cocodly/responsive-image";

import { ArrowRight, PhoneCall } from "lucide-react";

export function HomeHeroEmergencyCall() {
  return (
    <section 
      data-editable-id="home-hero-emergency-call-2"
      className="relative w-full min-h-[80vh] flex items-center bg-[color:var(--primary)] overflow-hidden reveal-up"
    >
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none group overflow-hidden">
        <img {...responsiveImage("https://images.pexels.com/photos/39353208/pexels-photo-39353208.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900", "100vw")} fetchPriority="high" 
          src="https://images.pexels.com/photos/39353208/pexels-photo-39353208.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900" 
          alt="Plumbing tools and pipes" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay transition duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--primary)] to-transparent pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)] w-full pt-[var(--space-md)] pb-[var(--space-xl)]">
        <div className="max-w-3xl border-l-4 border-[color:var(--accent)] pl-[var(--space-md)] sm:pl-[var(--space-lg)]">
          <div className="inline-flex items-center gap-[var(--space-xs)] bg-[color:var(--surface)] text-[color:var(--primary)] px-[var(--space-sm)] py-[var(--space-xs)] rounded-[var(--radius-sm)] mb-[var(--space-lg)] font-bold text-sm uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[color:var(--accent)] animate-pulse"></span>
            <span data-editable-id="hero-kicker">24/7 Emergency Service in Austin, Texas</span>
          </div>
          
          <h1 className="font-[family-name:var(--display-font)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[color:var(--surface)] font-bold leading-tight text-balance mb-[var(--space-md)]" data-editable-id="hero-headline">
            Leaky Pipes Plumbing
          </h1>
          
          <p className="text-lg sm:text-xl text-[color:var(--secondary)] max-w-[50ch] mb-[var(--space-xl)] leading-relaxed text-pretty" data-editable-id="hero-body">
            When water goes where it shouldn't, Austin relies on us. Fast, professional, and sturdy plumbing solutions for your home or business.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-[var(--space-md)]">
            <a 
              href="tel:+1234567890"
              className="group flex items-center gap-[var(--space-sm)] bg-[color:var(--accent)] text-[color:var(--surface)] px-[var(--space-lg)] py-[var(--space-md)] rounded-[var(--radius-md)] font-bold text-lg hover:bg-green-700 transition-all transition duration-300 ease-out-expo hover:-translate-y-0.5"
              data-editable-id="hero-cta-primary"
            >
              <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Call Now
            </a>
            <a 
              href="#services"
              className="flex items-center gap-[var(--space-xs)] text-[color:var(--surface)] hover:text-[color:var(--secondary)] px-[var(--space-md)] py-[var(--space-md)] font-medium transition-colors transition duration-300 ease-out-expo hover:-translate-y-0.5"
              data-editable-id="hero-cta-secondary"
            >
              View Services <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}