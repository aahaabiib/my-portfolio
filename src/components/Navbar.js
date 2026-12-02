"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/content";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-medium text-ink tracking-tight">
          {site.name}.
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink transition">
              {l.label}
            </a>
          ))}
          <a
            href={site.resumeUrl}
            className="ml-2 pl-6 border-l border-black/10 hover:text-ink transition"
          >
            Resume ↓
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden text-ink"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-cream px-6 py-4 space-y-3 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block text-muted hover:text-ink"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.resumeUrl}
            className="block text-muted hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Resume ↓
          </a>
        </div>
      )}
    </header>
  );
}
