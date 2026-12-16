"use client";

import { useState, useRef, useEffect } from "react";
import { Send, CheckCircle2, MapPin, Clock, ChevronDown } from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "clogged-drain", label: "Clogged Drain" },
  { value: "leak-repair", label: "Leak Repair" },
  { value: "emergency", label: "Emergency Plumbing" },
  { value: "other", label: "Other / General Inquiry" },
];

export function HomeAboutUsStory() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (serviceRef.current && !serviceRef.current.contains(e.target as Node)) {
        setIsServiceOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setIsServiceOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section 
      id="about" 
      data-editable-id="home-about-us-story-4"
      className="relative w-full bg-[color:var(--surface)] py-16 lg:py-24 border-t border-[color:var(--secondary)] reveal-up reveal-on-scroll"
    >
      <div className="max-w-7xl mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)]">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-xl)]">
          
          {/* Left Column: About Us */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-block border border-[color:var(--primary)] text-[color:var(--primary)] px-[var(--space-sm)] py-[var(--space-xs)] rounded-[var(--radius-sm)] text-xs font-bold uppercase tracking-widest w-fit mb-[var(--space-md)]" data-editable-id="about-kicker">
              About Us
            </div>
            
            <h2 className="font-[family-name:var(--display-font)] text-3xl sm:text-4xl text-[color:var(--primary)] font-bold mb-[var(--space-md)] text-balance" data-editable-id="about-headline">
              Austin's Trusted Local Plumbers
            </h2>
            
            <div className="prose prose-lg text-[color:var(--foreground)] mb-[var(--space-lg)]" data-editable-id="about-paragraph">
              <p className="mb-4">
                Leaky Pipes Plumbing was built on a simple premise: do the job right the first time. For over a decade, we've been serving the Austin, Texas area with honest pricing, technical expertise, and a commitment to keeping your home safe and dry.
              </p>
              <p>
                Whether it's a routine inspection or a midnight emergency, our licensed technicians treat your property with the respect it deserves. We don't just fix pipes; we restore your peace of mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)] mt-[var(--space-md)] border-t border-[color:var(--secondary)] pt-[var(--space-md)]">
              <div className="flex items-start gap-[var(--space-xs)] text-sm text-[color:var(--foreground)]">
                <MapPin className="w-5 h-5 text-[color:var(--accent)] shrink-0" />
                <span data-editable-id="about-location">Serving all of Austin, TX & surrounding areas</span>
              </div>
              <div className="flex items-start gap-[var(--space-xs)] text-sm text-[color:var(--foreground)]">
                <Clock className="w-5 h-5 text-[color:var(--accent)] shrink-0" />
                <span data-editable-id="about-hours">24/7 Emergency Service Available</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div id="contact" className="lg:col-span-7 bg-[color:var(--secondary)] p-[var(--space-lg)] sm:p-[var(--space-xl)] rounded-[var(--radius-lg)] border border-[color:color-mix(in_srgb,var(--primary)_10%,transparent)]">
            <div className="mb-[var(--space-lg)]">
              <h3 className="font-[family-name:var(--display-font)] text-2xl font-bold text-[color:var(--primary)] mb-[var(--space-xs)]" data-editable-id="contact-headline">
                Request Service
              </h3>
              <p className="text-[color:var(--foreground)] text-sm" data-editable-id="contact-subhead">
                Fill out the form below or call us directly for immediate assistance.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-[color:var(--surface)] p-[var(--space-lg)] rounded-[var(--radius-md)] border border-[color:var(--accent)] flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-[color:var(--accent)] mb-[var(--space-sm)]" />
                <h4 className="font-[family-name:var(--display-font)] text-xl font-bold text-[color:var(--primary)] mb-[var(--space-xs)]">Request Received</h4>
                <p className="text-[color:var(--foreground)]">We'll be in touch shortly to confirm your appointment.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-[var(--space-md)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
                  <div className="space-y-[var(--space-xs)]">
                    <label htmlFor="name" className="block text-sm font-bold text-[color:var(--primary)]">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-[color:var(--surface)] border border-[color:color-mix(in_srgb,var(--primary)_20%,transparent)] rounded-[var(--radius-sm)] px-4 py-3 text-[color:var(--foreground)] focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)] transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-[var(--space-xs)]">
                    <label htmlFor="phone" className="block text-sm font-bold text-[color:var(--primary)]">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-[color:var(--surface)] border border-[color:color-mix(in_srgb,var(--primary)_20%,transparent)] rounded-[var(--radius-sm)] px-4 py-3 text-[color:var(--foreground)] focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)] transition-all"
                      placeholder="(512) 555-0123"
                    />
                  </div>
                </div>

                <div className="space-y-[var(--space-xs)]" ref={serviceRef}>
                  <label id="service-label" className="block text-sm font-bold text-[color:var(--primary)]">Service Needed</label>
                  <div className="relative" data-editable-id="service-dropdown">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={isServiceOpen}
                      aria-labelledby="service-label"
                      onClick={() => setIsServiceOpen((o) => !o)}
                      className="w-full flex items-center justify-between bg-[color:var(--surface)] border border-[color:color-mix(in_srgb,var(--primary)_20%,transparent)] rounded-[var(--radius-sm)] px-4 py-3 text-[color:var(--foreground)] text-left focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)] transition-all transition duration-300 ease-out-expo hover:-translate-y-0.5"
                    >
                      <span>{selectedService.label}</span>
                      <ChevronDown className={`w-4 h-4 text-[color:var(--primary)] transition-transform duration-200 ${isServiceOpen ? "rotate-180" : ""}`} />
                    </button>

                    {isServiceOpen && (
                      <ul
                        role="listbox"
                        aria-labelledby="service-label"
                        className="absolute z-20 mt-2 w-full bg-[color:var(--surface)] border border-[color:color-mix(in_srgb,var(--primary)_20%,transparent)] rounded-[var(--radius-sm)] shadow-lift overflow-hidden reveal-fade reveal-on-scroll"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <li
                            key={option.value}
                            role="option"
                            aria-selected={selectedService.value === option.value}
                            onClick={() => {
                              setSelectedService(option);
                              setIsServiceOpen(false);
                            }}
                            className={`px-4 py-3 text-sm cursor-pointer transition-colors ${
                              selectedService.value === option.value
                                ? "bg-[color:var(--accent)] text-[color:var(--surface)] font-bold"
                                : "text-[color:var(--foreground)] hover:bg-[color:color-mix(in_srgb,var(--primary)_8%,transparent)]"
                            }`}
                          >
                            {option.label}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="space-y-[var(--space-xs)]">
                  <label htmlFor="message" className="block text-sm font-bold text-[color:var(--primary)]">Message (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-[color:var(--surface)] border border-[color:color-mix(in_srgb,var(--primary)_20%,transparent)] rounded-[var(--radius-sm)] px-4 py-3 text-[color:var(--foreground)] focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)] transition-all resize-none"
                    placeholder="Briefly describe the issue..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-[var(--space-xs)] bg-[color:var(--primary)] text-[color:var(--surface)] font-bold py-4 rounded-[var(--radius-sm)] hover:opacity-90 transition-opacity transition duration-300 ease-out-expo hover:-translate-y-0.5"
                >
                  <Send className="w-5 h-5" />
                  Send Request
                </button>
              </form>
            )}
            
          </div>

        </div>
      </div>
    </section>
  );
}