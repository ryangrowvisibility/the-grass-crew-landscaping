export default function PullQuote() {
  return (
    <section
      className="py-24 md:py-32"
      style={{ backgroundColor: "oklch(0.65 0.14 55)" }}
      aria-label="Customer testimonial"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8" aria-label="5 out of 5 stars">
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} />
          ))}
        </div>

        {/* Quote mark */}
        <div
          className="font-display text-8xl leading-none mb-0 -mb-6 block"
          style={{ color: "oklch(0.18 0.06 145 / 0.25)" }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <blockquote>
          <p
            className="font-display uppercase leading-tight mb-8"
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
              color: "oklch(0.18 0.06 145)",
              letterSpacing: "0.02em",
            }}
          >
            Team was punctual, hardworking, and very respectful. Transformed the
            outdoor space completely. Cutting, cleaning, and finishing done
            perfectly. Fair pricing, smooth communication. Will hire again.
          </p>

          <footer>
            <cite
              className="not-italic text-sm font-semibold uppercase tracking-widest block"
              style={{ color: "oklch(0.25 0.05 145)", letterSpacing: "0.12em" }}
            >
              Harmeet K. &mdash; Landscaping, Brampton
            </cite>
            <span
              className="text-xs mt-1 block uppercase tracking-widest"
              style={{ color: "oklch(0.35 0.06 145)", letterSpacing: "0.12em" }}
            >
              5-Star Google Review
            </span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="oklch(0.18 0.06 145)" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
