"use client";

import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: "oklch(0.16 0.06 145 / 0.96)",
        borderColor: "oklch(0.32 0.05 145)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-display text-lg tracking-widest uppercase"
          style={{ color: "oklch(0.94 0.02 80)", letterSpacing: "0.12em" }}
          aria-label="The Grass Crew Landscaping home"
        >
          The Grass Crew
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Process", href: "#process" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium uppercase tracking-widest transition-colors duration-200"
              style={{ color: "oklch(0.78 0.03 80)", letterSpacing: "0.1em" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.65 0.14 55)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.78 0.03 80)")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:4372469572"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all duration-200 active:scale-[0.97]"
          style={{
            backgroundColor: "oklch(0.65 0.14 55)",
            color: "oklch(0.18 0.06 145)",
            letterSpacing: "0.08em",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor =
              "oklch(0.72 0.14 55)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor =
              "oklch(0.65 0.14 55)")
          }
        >
          <PhoneIcon />
          437-246-9572
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          style={{ color: "oklch(0.94 0.02 80)" }}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t px-6 py-6 flex flex-col gap-4"
          style={{
            backgroundColor: "oklch(0.16 0.06 145)",
            borderColor: "oklch(0.32 0.05 145)",
          }}
        >
          {[
            { label: "Services", href: "#services" },
            { label: "Process", href: "#process" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium uppercase tracking-widest py-2"
              style={{ color: "oklch(0.78 0.03 80)", letterSpacing: "0.1em" }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:4372469572"
            className="mt-2 flex items-center justify-center gap-2 py-3 font-semibold uppercase tracking-wider text-sm"
            style={{
              backgroundColor: "oklch(0.65 0.14 55)",
              color: "oklch(0.18 0.06 145)",
            }}
          >
            <PhoneIcon />
            437-246-9572
          </a>
        </div>
      )}
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
