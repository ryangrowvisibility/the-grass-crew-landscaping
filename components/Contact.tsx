export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-36"
      style={{ backgroundColor: "oklch(0.18 0.06 145)" }}
      aria-label="Contact information"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.15em" }}
          >
            Ready to Start
          </p>
          <h2
            className="font-display uppercase leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "oklch(0.94 0.02 80)",
            }}
          >
            Call The Crew
          </h2>
        </div>

        {/* Phone-card hero */}
        <div
          className="max-w-2xl mx-auto p-12 text-center border mb-12"
          style={{
            borderColor: "oklch(0.65 0.14 55 / 0.4)",
            backgroundColor: "oklch(0.22 0.055 145)",
          }}
        >
          <a
            href="tel:4372469572"
            className="font-display uppercase block leading-none transition-all duration-200 active:scale-[0.97]"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              color: "oklch(0.65 0.14 55)",
            }}
            aria-label="Call The Grass Crew at 4 3 7, 2 4 6, 9 5 7 2"
          >
            437-246-9572
          </a>
          <p
            className="mt-4 text-sm uppercase tracking-widest"
            style={{ color: "oklch(0.58 0.04 145)", letterSpacing: "0.12em" }}
          >
            Tap to call &mdash; available daily, closes 9 PM
          </p>
        </div>

        {/* Info grid */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              icon: <LocationIcon />,
              label: "Service Area",
              value: "Brampton, Ontario",
            },
            {
              icon: <ClockIcon />,
              label: "Hours",
              value: "Daily — Closes 9 PM",
            },
            {
              icon: <StarIcon />,
              label: "Google Rating",
              value: "5.0 Stars",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-6 text-center border"
              style={{ borderColor: "oklch(0.32 0.05 145)" }}
            >
              <div
                className="flex justify-center mb-3"
                style={{ color: "oklch(0.65 0.14 55)" }}
              >
                {item.icon}
              </div>
              <p
                className="text-xs uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.50 0.05 145)", letterSpacing: "0.1em" }}
              >
                {item.label}
              </p>
              <p
                className="font-semibold text-sm"
                style={{ color: "oklch(0.86 0.025 80)" }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
