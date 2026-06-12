"use client";

import { Mail, Phone, Sparkles } from "lucide-react";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href="#quote"
        className="grid h-12 w-12 place-items-center rounded-full bg-blossom-400 text-white shadow-glow transition hover:-translate-y-0.5 sm:h-auto sm:w-auto sm:grid-flow-col sm:gap-2 sm:px-4 sm:py-3"
        aria-label="Get Free Quote"
        title="Get Free Quote"
      >
        <Sparkles className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">Get Free Quote</span>
      </a>
      <a
        href="tel:+61000000000"
        className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-soft transition hover:-translate-y-0.5 sm:h-auto sm:w-auto sm:grid-flow-col sm:gap-2 sm:px-4 sm:py-3"
        aria-label="Call Now"
        title="Call Now"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">Call Now</span>
      </a>
      <a
        href="mailto:stephsglowingcleans@gmail.com"
        className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-soft transition hover:-translate-y-0.5 sm:h-auto sm:w-auto sm:grid-flow-col sm:gap-2 sm:px-4 sm:py-3"
        aria-label="Email Us"
        title="Email Us"
      >
        <Mail className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">Email Us</span>
      </a>
    </div>
  );
}
