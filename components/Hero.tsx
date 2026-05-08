import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="min-h-[100dvh] pt-16 grid md:grid-cols-2"
      aria-label="Hero section"
    >
      {/* Left: Typography column */}
      <div
        className="flex flex-col justify-center px-8 md:px-16 py-20 md:py-0"
        style={{ backgroundColor: "oklch(0.18 0.06 145)" }}
      >
        {/* Location chip */}
        <div className="mb-8 flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3 py-1.5"
            style={{
              backgroundColor: "oklch(0.65 0.14 55 / 0.15)",
              color: "oklch(0.65 0.14 55)",
              letterSpacing: "0.12em",
            }}
          >
            <LocationIcon />
            Brampton, Ontario
          </span>
        </div>

        {/* Main heading — heavy condensed grotesque */}
        <h1
          className="font-display leading-none uppercase mb-6"
          style={{
            fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
            color: "oklch(0.94 0.02 80)",
            letterSpacing: "0.02em",
          }}
        >
          Brampton&apos;s
          <br />
          <span style={{ color: "oklch(0.65 0.14 55)" }}>Outdoor</span>
          <br />
          Transformation
          <br />
          Crew
        </h1>

        <p
          className="text-lg md:text-xl leading-relaxed mb-10 max-w-md"
          style={{ color: "oklch(0.78 0.03 80)" }}
        >
          We handle everything start to finish — lawn cutting, edging, garden
          cleanup, and complete outdoor transformations. Punctual crew, precise
          work, fair pricing. Open until 9 PM.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="tel:4372469572"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 font-body font-semibold uppercase tracking-wider text-base transition-all duration-200 active:scale-[0.97]"
            style={{
              backgroundColor: "oklch(0.65 0.14 55)",
              color: "oklch(0.18 0.06 145)",
              letterSpacing: "0.08em",
            }}
          >
            <PhoneIcon />
            Call 437-246-9572
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 font-body font-semibold uppercase tracking-wider text-base border transition-all duration-200"
            style={{
              borderColor: "oklch(0.45 0.06 145)",
              color: "oklch(0.78 0.03 80)",
              letterSpacing: "0.08em",
            }}
          >
            See Our Work
          </a>
        </div>

        {/* Available hours note */}
        <p
          className="mt-8 text-sm"
          style={{ color: "oklch(0.60 0.04 145)" }}
        >
          Available daily — closes 9 PM
        </p>
      </div>

      {/* Right: Photo */}
      <div className="relative min-h-[50vh] md:min-h-full">
        <Image
          src="/images/photo1.jpg"
          alt="The Grass Crew Landscaping transforming a Brampton outdoor space"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Overlay gradient for blending at top on mobile */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.18 0.06 145) 0%, transparent 30%)",
          }}
          aria-hidden="true"
        />
        {/* Dark tint to let any caption show */}
        <div
          className="absolute bottom-0 left-0 right-0 p-6"
          style={{
            background:
              "linear-gradient(to top, oklch(0.10 0.04 145 / 0.7) 0%, transparent 100%)",
          }}
        >
          <p
            className="text-xs uppercase tracking-widest"
            style={{ color: "oklch(0.78 0.03 80)", letterSpacing: "0.15em" }}
          >
            Recent project — Brampton residential
          </p>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}
