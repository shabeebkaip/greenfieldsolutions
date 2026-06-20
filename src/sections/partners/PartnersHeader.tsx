import { Reveal } from "@/components/shared/Reveal";
import { PARTNERS_HEADER, PARTNER_CATEGORIES } from "@/content/partners";

export function PartnersHeader() {
  return (
    <div className="text-center">
      <Reveal>
        <span className="section-label">{PARTNERS_HEADER.eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08} className="mt-4">
        <h2 className="heading-xl">{PARTNERS_HEADER.heading}</h2>
      </Reveal>
      <Reveal delay={0.14} className="mt-4">
        <p className="body-lg max-w-[540px] mx-auto">{PARTNERS_HEADER.subheading}</p>
      </Reveal>

      {/* Category pills */}
      <Reveal delay={0.2} className="mt-7">
        <div className="flex flex-wrap justify-center gap-2">
          {PARTNER_CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="px-4 py-1.5 border border-black/[0.09] font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-gf-text-secondary/70"
            >
              {cat}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
