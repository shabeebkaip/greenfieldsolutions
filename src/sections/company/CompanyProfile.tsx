import { SectionContainer } from "@/components/layout/SectionContainer";
import { Reveal } from "@/components/shared/Reveal";
import { COMPANY_PROFILE } from "@/content/company";

export function CompanyProfile() {
  const { eyebrow, headline, paragraphs, capabilities } = COMPANY_PROFILE;

  return (
    <section className="relative bg-white section-spacing overflow-hidden">
      {/* Hairline drafting baselines */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />

      {/* Barely-visible radial accent — top-left anchor, depth without decoration */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(55% 45% at 0% 0%, rgba(8,145,209,0.028) 0%, transparent 65%)",
        }}
      />

      <SectionContainer className="relative">

        {/* Eyebrow */}
        <Reveal>
          <span className="section-label">{eyebrow}</span>
        </Reveal>

        {/*
          Two-column editorial layout
          ────────────────────────────
          Left  — Display headline + capability domain list
          Right — Three body paragraphs separated by hairline rules,
                  inset with a left margin rule (briefing document convention)
        */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 xl:gap-20 items-start">

          {/* ── Left column ─────────────────────────────────────────── */}
          <div className="flex flex-col gap-12 lg:gap-16">

            {/* Display headline */}
            <Reveal delay={0.06}>
              <h2
                className="font-heading font-bold tracking-tight leading-[1.06] text-gf-text-primary"
                style={{
                  fontSize: "clamp(2.375rem, 3.5vw + 0.5rem, 3.75rem)",
                  letterSpacing: "-0.022em",
                }}
              >
                {headline}
              </h2>
            </Reveal>

            {/* Capability domain list */}
            <Reveal delay={0.18}>
              <div>
                {/* Label */}
                <div className="flex items-center gap-3 mb-5">
                  <span
                    aria-hidden
                    className="inline-block w-1 h-1 rounded-full bg-gf-primary/60"
                  />
                  <span className="font-mono text-[0.625rem] tracking-[0.22em] uppercase text-gf-text-secondary/45">
                    Capability Domains
                  </span>
                </div>

                {/* Entries — 2×2 grid */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-3.5">
                  {capabilities.map((cap) => (
                    <div key={cap.number} className="flex items-baseline gap-2.5 group">
                      <span className="font-mono text-[0.625rem] tracking-[0.14em] tabular-nums text-gf-primary/55 shrink-0">
                        {cap.number}
                      </span>
                      <span className="text-[0.9375rem] font-medium text-gf-text-primary/80 leading-tight">
                        {cap.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── Right column ─────────────────────────────────────────── */}
          {/*
            Left margin rule: a single 1px border-left at low opacity reads
            as a briefing document margin line — purely typographic, no card.
          */}
          <div className="relative pl-7 lg:pl-8 border-l border-black/[0.07] flex flex-col lg:pt-[6px]">

            {/* Corner register mark at the top of the margin rule */}
            <span
              aria-hidden
              className="absolute -top-px -left-px w-2 h-2 border-t border-l border-gf-primary/40"
            />
            <span
              aria-hidden
              className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-gf-primary/40"
            />

            {paragraphs.map((para, i) => (
              <div key={i}>
                <Reveal delay={0.14 + i * 0.08}>
                  <p className="body-lg">{para}</p>
                </Reveal>

                {/* Hairline rule between paragraphs, not after the last */}
                {i < paragraphs.length - 1 && (
                  <div className="my-7 h-px bg-black/[0.06]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering footer stamp */}
        <div className="mt-10 lg:mt-12 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gf-text-secondary/30">
          <span>Riyadh · Kingdom of Saudi Arabia</span>
        </div>

      </SectionContainer>
    </section>
  );
}
