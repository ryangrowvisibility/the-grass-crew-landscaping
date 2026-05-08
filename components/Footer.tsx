export default function Footer() {
  return (
    <footer
      className="py-10 border-t"
      style={{
        backgroundColor: "oklch(0.14 0.055 145)",
        borderColor: "oklch(0.28 0.05 145)",
      }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="font-display text-lg uppercase tracking-widest"
          style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.12em" }}
        >
          The Grass Crew Landscaping
        </span>

        <p
          className="text-xs text-center md:text-left"
          style={{ color: "oklch(0.45 0.04 145)" }}
        >
          Serving Brampton &amp; surrounding areas &mdash; Available daily, closes 9 PM
        </p>

        <a
          href="tel:4372469572"
          className="text-sm font-semibold uppercase tracking-wider"
          style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.1em" }}
        >
          437-246-9572
        </a>
      </div>
    </footer>
  );
}
