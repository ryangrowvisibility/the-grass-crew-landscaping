export default function RatingStrip() {
  return (
    <section
      className="py-5 border-y"
      style={{
        backgroundColor: "oklch(0.65 0.14 55)",
        borderColor: "oklch(0.52 0.12 55)",
      }}
      aria-label="Rating and trust signals"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Rating */}
        <div className="flex items-center gap-3">
          <div className="flex gap-0.5" aria-label="5 out of 5 stars">
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <span
            className="font-body font-semibold text-sm uppercase tracking-wider"
            style={{ color: "oklch(0.18 0.06 145)", letterSpacing: "0.08em" }}
          >
            5.0 on Google
          </span>
        </div>

        {/* Divider */}
        <div
          className="hidden sm:block w-px h-6"
          style={{ backgroundColor: "oklch(0.18 0.06 145 / 0.25)" }}
          aria-hidden="true"
        />

        {/* Service chips */}
        <div className="flex flex-wrap items-center gap-3 justify-center">
          {[
            "Lawn Cutting",
            "Edging",
            "Garden Cleanup",
            "Outdoor Transformation",
          ].map((service) => (
            <span
              key={service}
              className="text-xs font-semibold uppercase tracking-wider px-3 py-1"
              style={{
                backgroundColor: "oklch(0.18 0.06 145 / 0.15)",
                color: "oklch(0.18 0.06 145)",
                letterSpacing: "0.08em",
              }}
            >
              {service}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div
          className="hidden sm:block w-px h-6"
          style={{ backgroundColor: "oklch(0.18 0.06 145 / 0.25)" }}
          aria-hidden="true"
        />

        {/* Hours */}
        <div className="flex items-center gap-2">
          <ClockIcon />
          <span
            className="font-body font-semibold text-sm uppercase tracking-wider"
            style={{ color: "oklch(0.18 0.06 145)", letterSpacing: "0.08em" }}
          >
            Open — Closes 9 PM
          </span>
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="oklch(0.18 0.06 145)" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.18 0.06 145)" strokeWidth="2.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
