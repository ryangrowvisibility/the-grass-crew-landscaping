export default function Standards() {
  return (
    <section
      id="about"
      className="py-24 md:py-36"
      style={{ backgroundColor: "oklch(0.22 0.055 145)" }}
      aria-label="Our standards"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        {/* Left: heading */}
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.15em" }}
          >
            The Standard
          </p>
          <h2
            className="font-display uppercase leading-none"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              color: "oklch(0.94 0.02 80)",
            }}
          >
            Why The
            <br />
            Grass Crew
            <br />
            Is Different
          </h2>
        </div>

        {/* Right: standards copy */}
        <div>
          <div
            className="space-y-8 text-base leading-relaxed"
            style={{ color: "oklch(0.72 0.03 80)" }}
          >
            <p>
              Most landscaping services show up, cut the grass, and leave.
              That&apos;s fine for some jobs. But The Grass Crew was built around a
              different philosophy: that a property should be left better than
              it was found — not just technically mowed, but actually finished.
            </p>
            <p>
              That means edging is included, not quoted separately. It means
              debris gets cleared, not left at the property line. It means the
              crew treats your outdoor space with the same care they&apos;d bring to
              their own. And it means communication is clear from the first
              call to the final walk-through.
            </p>
            <p>
              Fair pricing is a non-negotiable. You get an honest quote, you
              get the work described, and you get a result you can verify before
              the crew leaves. No hidden charges, no scope creep without asking
              first. Just professional landscaping work done the way it should be.
            </p>
            <p>
              Brampton is our home territory. We know the properties, we know
              the seasons, and we know how much it matters to have outdoor
              space you&apos;re actually proud of. That&apos;s why every job gets the full
              effort — whether it&apos;s a weekly lawn maintenance or a ground-up
              outdoor transformation.
            </p>
          </div>

          {/* Pillars */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {[
              { label: "Punctual", desc: "On time, every visit" },
              { label: "Precise", desc: "Clean results every cut" },
              { label: "Fair", desc: "Honest pricing upfront" },
            ].map((pillar) => (
              <div
                key={pillar.label}
                className="p-5 border"
                style={{ borderColor: "oklch(0.35 0.05 145)" }}
              >
                <p
                  className="font-display text-xl uppercase mb-1"
                  style={{ color: "oklch(0.65 0.14 55)" }}
                >
                  {pillar.label}
                </p>
                <p
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "oklch(0.58 0.04 145)", letterSpacing: "0.08em" }}
                >
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
