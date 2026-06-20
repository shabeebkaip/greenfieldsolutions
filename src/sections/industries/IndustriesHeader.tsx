import { Reveal } from "@/components/shared/Reveal";
import { INDUSTRIES_HEADER } from "@/content/industries";

export function IndustriesHeader() {
  return (
    <div className="max-w-[640px]">
      <Reveal>
        <span className="section-label">{INDUSTRIES_HEADER.eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08} className="mt-4">
        <h2 className="heading-xl whitespace-pre-line">
          {INDUSTRIES_HEADER.heading}
        </h2>
      </Reveal>
      <Reveal delay={0.16} className="mt-5">
        <p className="body-lg">{INDUSTRIES_HEADER.subheading}</p>
      </Reveal>
    </div>
  );
}
