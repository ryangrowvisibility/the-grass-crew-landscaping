"use client";

import { useState } from "react";

const services = [
  {
    num: "01",
    title: "Lawn Cutting & Edging",
    icon: <LawnIcon />,
    body: "Precision lawn cutting at the height your grass needs, followed by clean edge work along walkways, driveways, and garden borders. Every mow ends with a final pass for consistency — no patchy strips, no missed corners. Whether weekly maintenance or a one-time tidy-up, the result is a lawn that looks intentional.",
    tags: ["Weekly service", "One-time cuts", "Edging included"],
  },
  {
    num: "02",
    title: "Garden Cleanup",
    icon: <GardenIcon />,
    body: "Season-end and mid-season garden cleanups that actually get things under control. Removal of dead plant material, overgrown weeds, leaf and debris accumulation, and surface debris across beds and borders. We haul everything away so you're left with a clean slate — ready for new planting or just a tidy season close.",
    tags: ["Debris removal", "Bed clearing", "Weed removal"],
  },
  {
    num: "03",
    title: "Outdoor Space Transformation",
    icon: <TransformIcon />,
    body: "This is the full-scope work: taking an overgrown, neglected, or unfinished outdoor space and reshaping it into something you're proud of. Start to finish means we assess what you have, plan what you want, and execute through cutting, clearing, shaping, and finishing. Communication throughout. Walk-through at the end. No half-measures.",
    tags: ["Full scope", "Start to finish", "Walk-through included"],
  },
  {
    num: "04",
    title: "Maintenance Programs",
    icon: <MaintenanceIcon />,
    body: "Keeping a property looking good requires consistency, not just one great visit. Regular maintenance programs cover ongoing lawn care, seasonal cleanups, and garden upkeep so your property never falls behind. We handle the schedule so you don't have to think about it — and you get the same crew, same standard, every visit.",
    tags: ["Seasonal schedule", "Regular visits", "Same crew"],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-24 md:py-36"
      style={{ backgroundColor: "oklch(0.92 0.02 80)" }}
      aria-label="Our services"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 md:mb-20 max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.15em" }}
          >
            What We Do
          </p>
          <h2
            className="font-display uppercase leading-none"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "oklch(0.18 0.06 145)",
            }}
          >
            Landscaping
            <br />
            That Goes
            <br />
            All The Way
          </h2>
          <p
            className="mt-6 text-lg leading-relaxed"
            style={{ color: "oklch(0.35 0.04 145)" }}
          >
            From the first cut to the final cleanup, The Grass Crew handles
            every detail. No job half-finished, no property left looking
            inconsistent. When we say start to finish, we mean it.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <article
              key={i}
              className="p-8 transition-all duration-200 cursor-default"
              style={{
                backgroundColor:
                  hovered === i
                    ? "oklch(0.18 0.06 145)"
                    : "oklch(0.85 0.025 80)",
                outline:
                  hovered === i
                    ? "none"
                    : "1px solid oklch(0.75 0.025 80)",
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-display text-5xl leading-none"
                  style={{
                    color:
                      hovered === i
                        ? "oklch(0.65 0.14 55 / 0.4)"
                        : "oklch(0.65 0.14 55 / 0.3)",
                  }}
                >
                  {service.num}
                </span>
                <span
                  style={{
                    color:
                      hovered === i
                        ? "oklch(0.65 0.14 55)"
                        : "oklch(0.35 0.04 145)",
                  }}
                >
                  {service.icon}
                </span>
              </div>

              <h3
                className="font-display text-2xl uppercase leading-tight mb-4"
                style={{
                  color:
                    hovered === i ? "oklch(0.94 0.02 80)" : "oklch(0.18 0.06 145)",
                }}
              >
                {service.title}
              </h3>

              <p
                className="text-sm leading-relaxed mb-6"
                style={{
                  color:
                    hovered === i ? "oklch(0.72 0.03 80)" : "oklch(0.38 0.04 145)",
                }}
              >
                {service.body}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1"
                    style={{
                      backgroundColor:
                        hovered === i
                          ? "oklch(0.65 0.14 55 / 0.15)"
                          : "oklch(0.65 0.14 55 / 0.12)",
                      color:
                        hovered === i
                          ? "oklch(0.65 0.14 55)"
                          : "oklch(0.52 0.12 55)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LawnIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 17c0 0 2-8 9-8s9 8 9 8" />
      <path d="M3 21h18" />
      <path d="M9 9c0-3 1.5-5 3-5s3 2 3 5" />
    </svg>
  );
}

function GardenIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22V12" />
      <path d="M12 12C12 12 7 10 5 6c0 0 4 0 7 6z" />
      <path d="M12 12C12 12 17 10 19 6c0 0-4 0-7 6z" />
      <path d="M12 12c0 0-2-5 2-9 0 0 2 4-2 9z" />
    </svg>
  );
}

function TransformIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <path d="M10 6h4M10 18h4M6 10v4M18 10v4" />
    </svg>
  );
}

function MaintenanceIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}
