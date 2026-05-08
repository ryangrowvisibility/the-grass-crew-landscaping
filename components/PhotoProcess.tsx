import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "You Call, We Listen",
    body: "Tell us what your property looks like and what you want it to look like. We ask the right questions upfront so there are no surprises. Most jobs can be quoted and scheduled same-day or next-day.",
  },
  {
    num: "02",
    title: "We Assess On-Site",
    body: "Before any blades spin, the crew walks the property. We note the areas that need the most attention, confirm the scope with you, and set clear expectations on what the finished result will be.",
  },
  {
    num: "03",
    title: "Cutting & Edging First",
    body: "Lawn work starts with precise cutting at the correct height, followed by clean edging along every hard border — walkways, driveways, garden beds. This establishes the frame everything else is measured against.",
  },
  {
    num: "04",
    title: "Cleanup & Detail Work",
    body: "Once cutting is done, we clear clippings, remove debris, pull weeds from beds, and attend to any garden areas in scope. Nothing is left mid-finished — the detail pass is part of the job, not an extra.",
  },
  {
    num: "05",
    title: "Final Walk-Through",
    body: "We walk the finished property with you. If anything needs a second look, we handle it before we leave. You don't sign off until you're satisfied — that's how the crew operates.",
  },
  {
    num: "06",
    title: "Ongoing or One-Time",
    body: "Whether you need a standing maintenance schedule or a single transformation, the process is the same. Consistent crew, consistent standard, every visit. We can set up a regular program or leave it as a one-time call — your choice.",
  },
];

export default function PhotoProcess() {
  return (
    <section
      id="process"
      className="py-24 md:py-36"
      style={{ backgroundColor: "oklch(0.18 0.06 145)" }}
      aria-label="Our process"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Left: Steps */}
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.15em" }}
            >
              How It Works
            </p>
            <h2
              className="font-display uppercase leading-none mb-12"
              style={{
                fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                color: "oklch(0.94 0.02 80)",
              }}
            >
              Start To Finish,
              <br />
              Every Time
            </h2>

            <div className="space-y-8">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-5">
                  <span
                    className="font-display text-3xl leading-none shrink-0 w-12 pt-0.5"
                    style={{ color: "oklch(0.65 0.14 55 / 0.5)" }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3
                      className="font-body font-semibold text-base uppercase tracking-wider mb-2"
                      style={{
                        color: "oklch(0.94 0.02 80)",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.64 0.04 145)" }}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo + trust card */}
          <div className="flex flex-col gap-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/photo1.jpg"
                alt="The Grass Crew team at work on a Brampton property"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 60%, oklch(0.12 0.05 145 / 0.5) 100%)",
                }}
                aria-hidden="true"
              />
            </div>

            {/* Inset trust card */}
            <div
              className="p-8 border"
              style={{
                backgroundColor: "oklch(0.22 0.055 145)",
                borderColor: "oklch(0.32 0.05 145)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.65 0.14 55)", letterSpacing: "0.12em" }}
              >
                Our Commitment
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "oklch(0.78 0.03 80)" }}
              >
                Every job, every time: punctual arrival, hardworking crew, and
                communication throughout. You&apos;ll never be left wondering
                what happened — and you&apos;ll never pay for a job that
                doesn&apos;t meet the standard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
