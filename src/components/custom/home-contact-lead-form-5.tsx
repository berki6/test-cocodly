"use client";

import React, { useState, useRef, useEffect } from "react";
import { MapPin, Phone, Clock, AlertTriangle, ChevronDown } from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "", label: "Select a service..." },
  { value: "clogged-drain", label: "Clogged Drain" },
  { value: "leak-repair", label: "Leak Repair" },
  { value: "emergency", label: "Emergency Plumbing" },
  { value: "water-heater", label: "Water Heater" },
  { value: "other", label: "Other / Not Sure" },
];

export function ContactLeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section className="bg-[color:var(--secondary)] py-16 lg:py-24 relative overflow-hidden reveal-up reveal-on-scroll">
      {/* Subtle background industrial pattern/accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[color:var(--surface)] opacity-50 transform skew-x-12 translate-x-32 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[var(--space-xl)] items-start">
          
          {/* Left Side: Editorial Metadata & Contact Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-[var(--space-lg)]">
              <span 
                data-editable-id="contact-eyebrow"
                className="text-[color:var(--accent)] font-bold tracking-wider uppercase text-sm mb-[var(--space-sm)] block"
              >
                Dispatch & Scheduling
              </span>
              <h2 
                data-editable-id="contact-headline"
                className="font-[family-name:var(--display-font)] text-4xl sm:text-5xl text-[color:var(--primary)] leading-tight text-balance"
              >
                Request Service in Austin
              </h2>
              <p 
                data-editable-id="contact-subheadline"
                className="mt-[var(--space-md)] text-[color:var(--foreground)] opacity-80 text-lg max-w-[40ch]"
              >
                Whether it's a stubborn clog, a hidden leak, or a midnight emergency, our local crew is ready to deploy.
              </p>
            </div>

            <div className="flex flex-col gap-[var(--space-md)] mt-[var(--space-md)]">
              <div className="flex items-start gap-[var(--space-sm)] p-[var(--space-md)] bg-[color:var(--surface)] rounded-[var(--radius-md)] border border-black/5 shadow-sm">
                <Phone className="w-6 h-6 text-[color:var(--accent)] shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-[color:var(--primary)]">Direct Dispatch</h3>
                  <p className="text-[color:var(--foreground)] opacity-70 mt-1">Call us directly for immediate response.</p>
                  <a href="tel:+15550123456" className="text-[color:var(--primary)] font-bold text-lg mt-2 inline-block hover:text-[color:var(--accent)] transition-colors transition duration-300 ease-out-expo hover:-translate-y-0.5">
                    (555) 012-3456
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-[var(--space-sm)] p-[var(--space-md)] bg-[color:var(--surface)] rounded-[var(--radius-md)] border border-black/5 shadow-sm">
                <AlertTriangle className="w-6 h-6 text-[color:var(--accent)] shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-[color:var(--primary)]">24/7 Emergency Plumbing</h3>
                  <p className="text-[color:var(--foreground)] opacity-70 mt-1">
                    Burst pipes don't wait for business hours. We're on call round-the-clock for Austin residents.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-[var(--space-sm)] p-[var(--space-md)] bg-[color:var(--surface)] rounded-[var(--radius-md)] border border-black/5 shadow-sm">
                <MapPin className="w-6 h-6 text-[color:var(--primary)] shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-[color:var(--primary)]">Service Area</h3>
                  <p className="text-[color:var(--foreground)] opacity-70 mt-1">
                    Proudly serving Austin, Texas and surrounding Travis County neighborhoods.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Lead Form */}
          <div className="lg:col-span-7 bg-[color:var(--surface)] p-6 sm:p-8 lg:p-[var(--space-xl)] rounded-[var(--radius-lg)] shadow-xl border border-black/5">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div className="w-16 h-16 bg-[color:var(--secondary)] rounded-full flex items-center justify-center mb-[var(--space-md)]">
                  <svg className="w-8 h-8 text-[color:var(--primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--display-font)] text-3xl text-[color:var(--primary)] mb-2">
                  Request Received
                </h3>
                <p className="text-[color:var(--foreground)] opacity-80 max-w-md">
                  We've got your details. A dispatcher from Leaky Pipes Plumbing will contact you shortly to confirm your appointment time.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-[var(--space-lg)] text-[color:var(--accent)] font-bold hover:underline transition duration-300 ease-out-expo hover:-translate-y-0.5"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-[var(--space-md)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
                  <div className="flex flex-col gap-[var(--space-xs)]">
                    <label htmlFor="firstName" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                      First Name
                    </label>
                    <input 
                      type="text" 
                      id="firstName" 
                      required
                      className="w-full p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="flex flex-col gap-[var(--space-xs)]">
                    <label htmlFor="lastName" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                      Last Name
                    </label>
                    <input 
                      type="text" 
                      id="lastName" 
                      required
                      className="w-full p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
                  <div className="flex flex-col gap-[var(--space-xs)]">
                    <label htmlFor="phone" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                      Phone Number
                    </label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors"
                      placeholder="(512) 555-0199"
                    />
                  </div>
                  <div className="flex flex-col gap-[var(--space-xs)]" ref={serviceRef}>
                    <label id="serviceType-label" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                      Service Needed
                    </label>
                    <div className="relative" data-editable-id="contact-service-dropdown">
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={isServiceOpen}
                        aria-labelledby="serviceType-label"
                        onClick={() => setIsServiceOpen((o) => !o)}
                        className="w-full flex items-center justify-between p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors text-left text-[color:var(--foreground)] transition duration-300 ease-out-expo hover:-translate-y-0.5"
                      >
                        <span className={selectedService.value === "" ? "opacity-60" : ""}>{selectedService.label}</span>
                        <ChevronDown className={`w-4 h-4 text-[color:var(--primary)] transition-transform duration-200 ${isServiceOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isServiceOpen && (
                        <ul
                          role="listbox"
                          aria-labelledby="serviceType-label"
                          className="absolute z-20 mt-2 w-full bg-[color:var(--surface)] border border-black/5 rounded-[var(--radius-sm)] shadow-lift overflow-hidden reveal-fade reveal-on-scroll"
                        >
                          {SERVICE_OPTIONS.filter((o) => o.value !== "").map((option) => (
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
                                  ? "bg-[color:var(--accent)] text-white font-bold"
                                  : "text-[color:var(--foreground)] hover:bg-[color:var(--secondary)]"
                              }`}
                            >
                              {option.label}
                            </li>
                          ))}
                        </ul>
                      )}
                      <input type="hidden" id="serviceType" name="serviceType" value={selectedService.value} required />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-[var(--space-xs)]">
                  <label htmlFor="address" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                    Service Address (Austin Area)
                  </label>
                  <input 
                    type="text" 
                    id="address" 
                    required
                    className="w-full p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors"
                    placeholder="123 Congress Ave, Austin, TX"
                  />
                </div>

                <div className="flex flex-col gap-[var(--space-xs)]">
                  <label htmlFor="message" className="text-sm font-bold text-[color:var(--primary)] uppercase tracking-wide">
                    Describe the Issue
                  </label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    className="w-full p-3 bg-[color:var(--secondary)] border border-transparent focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)] rounded-[var(--radius-sm)] outline-none transition-colors resize-none"
                    placeholder="Water is pooling under the kitchen sink..."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-[var(--space-sm)] w-full bg-[color:var(--accent)] text-white font-bold py-4 px-8 rounded-[var(--radius-md)] hover:bg-[color:var(--primary)] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 transition duration-300 ease-out-expo hover:-translate-y-0.5"
                >
                  {isSubmitting ? "Sending Request..." : "Request Service Now"}
                </button>
                <p className="text-center text-xs text-[color:var(--foreground)] opacity-60 mt-2">
                  By submitting, you agree to be contacted by Leaky Pipes Plumbing regarding your service request.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
