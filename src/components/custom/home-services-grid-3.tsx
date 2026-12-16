"use client";
import { responsiveImage } from "@/components/cocodly/responsive-image";

import { Droplet, Wrench, AlertTriangle } from "lucide-react";

export function HomeServicesGrid() {
  return (
    <section 
      id="services" 
      data-editable-id="home-services-grid-3"
      className="relative w-full bg-[color:var(--secondary)] py-16 lg:py-24 reveal-up reveal-on-scroll"
    >
      <div className="max-w-7xl mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)]">
        
        <div className="mb-[var(--space-xl)] max-w-2xl">
          <h2 className="font-[family-name:var(--display-font)] text-3xl sm:text-4xl md:text-5xl text-[color:var(--primary)] font-bold mb-[var(--space-sm)]" data-editable-id="services-headline">
            Our Services
          </h2>
          <p className="text-[color:var(--foreground)] text-lg" data-editable-id="services-subhead">
            Industrial-grade solutions for everyday residential problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-[var(--space-md)]">
          
          {/* Clogged Drains - Large Tile */}
          <div className="md:col-span-7 bg-[color:var(--surface)] p-[var(--space-lg)] sm:p-[var(--space-xl)] rounded-[var(--radius-md)] border border-[color:color-mix(in_srgb,var(--primary)_10%,transparent)] shadow-sm flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-[color:var(--secondary)] rounded-[var(--radius-sm)] flex items-center justify-center mb-[var(--space-md)] group-hover:bg-[color:var(--accent)] group-hover:text-[color:var(--surface)] transition-colors text-[color:var(--primary)]">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="font-[family-name:var(--display-font)] text-2xl font-bold text-[color:var(--primary)] mb-[var(--space-sm)]" data-editable-id="service-1-title">
                Clogged Drains
              </h3>
              <p className="text-[color:var(--foreground)] leading-relaxed max-w-[40ch]" data-editable-id="service-1-desc">
                From stubborn kitchen sinks to main sewer line backups, our heavy-duty augers and hydro-jetting equipment clear the toughest blockages fast.
              </p>
            </div>
            <div className="mt-[var(--space-lg)] group overflow-hidden">
              <img {...responsiveImage("https://images.pexels.com/photos/4239115/pexels-photo-4239115.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800", "auto, (min-width: 1280px) 747px, (min-width: 768px) 59vw, 100vw")} loading="lazy" decoding="async" 
                src="https://images.pexels.com/photos/4239115/pexels-photo-4239115.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800" 
                alt="Clearing a clogged drain" 
                className="w-full h-48 object-cover rounded-[var(--radius-sm)] transition duration-700 ease-out-expo group-hover:scale-[1.04]"
              />
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="md:col-span-5 flex flex-col gap-[var(--space-md)]">
            
            {/* Leak Repair */}
            <div className="flex-1 bg-[color:var(--primary)] text-[color:var(--surface)] p-[var(--space-lg)] rounded-[var(--radius-md)] flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-[var(--space-md)] opacity-10 pointer-events-none">
                <Wrench className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-[color:color-mix(in_srgb,var(--surface)_10%,transparent)] rounded-[var(--radius-sm)] flex items-center justify-center mb-[var(--space-sm)]">
                  <Wrench className="w-5 h-5 text-[color:var(--surface)]" />
                </div>
                <h3 className="font-[family-name:var(--display-font)] text-xl font-bold mb-[var(--space-xs)]" data-editable-id="service-2-title">
                  Leak Repair
                </h3>
                <p className="text-[color:color-mix(in_srgb,var(--surface)_80%,transparent)] leading-relaxed text-sm sm:text-base" data-editable-id="service-2-desc">
                  Precision detection and repair for dripping faucets, hidden pipe leaks, and water heater failures to protect your property from water damage.
                </p>
              </div>
            </div>

            {/* Emergency Plumbing */}
            <div className="flex-1 bg-[color:var(--accent)] text-[color:var(--surface)] p-[var(--space-lg)] rounded-[var(--radius-md)] flex flex-col justify-center relative overflow-hidden">
               <div className="absolute top-0 right-0 p-[var(--space-md)] opacity-10 pointer-events-none">
                <AlertTriangle className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-[color:color-mix(in_srgb,var(--surface)_20%,transparent)] rounded-[var(--radius-sm)] flex items-center justify-center mb-[var(--space-sm)]">
                  <AlertTriangle className="w-5 h-5 text-[color:var(--surface)]" />
                </div>
                <h3 className="font-[family-name:var(--display-font)] text-xl font-bold mb-[var(--space-xs)]" data-editable-id="service-3-title">
                  Emergency Plumbing
                </h3>
                <p className="text-[color:color-mix(in_srgb,var(--surface)_90%,transparent)] leading-relaxed text-sm sm:text-base" data-editable-id="service-3-desc">
                  Burst pipes don't wait for business hours. We provide rapid-response emergency services across Austin, day or night.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}