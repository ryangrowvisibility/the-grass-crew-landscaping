"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "The Grass Crew is based in Brampton, Ontario, and serves residential and commercial properties throughout the Brampton area. Not sure if we cover your neighbourhood? Call us at 437-246-9572 and we'll let you know — most Brampton locations are within our regular service zone.",
  },
  {
    q: "What exactly is included in a standard lawn cut?",
    a: "A standard lawn cut includes mowing the full grass area at the appropriate height, edging along all hard borders (driveways, walkways, garden bed edges), and clearing clippings from hard surfaces. We don't bill separately for edging — it's part of how the job gets done.",
  },
  {
    q: "Can you handle a full outdoor transformation, not just maintenance?",
    a: "Yes — transformation work is some of our most requested service. This covers assessing the current state of your outdoor space, planning the scope with you, and executing through cutting, clearing, shaping, and final finishing. Larger transformation projects may require an on-site assessment before we can give a firm quote.",
  },
  {
    q: "How does pricing work? Is it a flat rate or by the hour?",
    a: "Pricing depends on the scope and size of the job. Most standard lawn maintenance visits are quoted per-property based on size and condition. Larger transformation projects are quoted after an on-site assessment. We give you the number upfront so there are no surprises when the job is done.",
  },
  {
    q: "What are your hours? Can I book for evenings?",
    a: "We're available daily and operate until 9 PM, which makes it practical to book around your schedule. Most jobs are scheduled during daytime hours, but if you need an evening appointment, give us a call and we'll do our best to accommodate.",
  },
  {
    q: "Do I need to be home during the visit?",
    a: "Not necessarily. For standard lawn maintenance on properties where access is confirmed, we can often complete the job without you being present. For first visits or transformation projects, we prefer a brief walk-through with you at the start and end of the job.",
  },
  {
    q: "How do I book or get a quote?",
    a: "Call 437-246-9572. We'll talk through what you need, get the basic property details, and give you a quote on the call or schedule an on-site visit if the scope requires it. Fast, straightforward process — no long forms or waiting periods.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 md:py-36"
      style={{ backgroundColor: "oklch(0.92 0.02 80)" }}
      aria-label="Frequently asked questions"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.15em" }}
          >
            Common Questions
          </p>
          <h2
            className="font-display uppercase leading-none"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "oklch(0.18 0.06 145)",
            }}
          >
            Before You Call
          </h2>
        </div>

        <div className="divide-y" style={{ borderColor: "oklch(0.78 0.025 80)" }}>
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left py-6 flex items-start justify-between gap-6 transition-colors duration-150 group"
                aria-expanded={open === i}
                style={{ cursor: "pointer" }}
              >
                <span
                  className="font-body font-semibold text-base leading-snug flex-1"
                  style={{
                    color:
                      open === i
                        ? "oklch(0.52 0.12 55)"
                        : "oklch(0.22 0.06 145)",
                  }}
                >
                  {faq.q}
                </span>
                <span
                  className="shrink-0 mt-0.5 transition-transform duration-200"
                  style={{
                    color: "oklch(0.52 0.12 55)",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                  aria-hidden="true"
                >
                  <PlusIcon />
                </span>
              </button>
              {open === i && (
                <div className="pb-6">
                  <p
                    className="text-sm leading-relaxed max-w-2xl"
                    style={{ color: "oklch(0.40 0.04 145)" }}
                  >
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
