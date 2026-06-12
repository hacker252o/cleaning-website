"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Why Choose Us", "#why"],
  ["Testimonials", "#testimonials"],
  ["Get A Quote", "#quote"],
  ["Contact", "#contact"]
];

export function Navigation() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        solid || open ? "bg-white/90 shadow-soft backdrop-blur-xl" : "bg-white/35 backdrop-blur-md"
      }`}
    >
      <nav className="section-shell flex min-h-20 items-center justify-between gap-4">
        <BrandMark />
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold text-ink/75 transition hover:text-blossom-500"
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href="#quote"
          className="hidden rounded-full bg-blossom-400 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blossom-500 md:inline-flex"
        >
          Get A Free Quote
        </a>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-soft lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open ? (
        <div className="section-shell grid gap-2 pb-5 lg:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-bold text-ink/80 hover:bg-blossom-100"
            >
              {label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
