import { SectionContainer } from "@/components/layout/SectionContainer";
import { PartnersHeader } from "./PartnersHeader";
import { LogoMarquee } from "./LogoMarquee";
import { BRAND_LOGOS_ROW1, BRAND_LOGOS_ROW2 } from "@/content/partners";

export function Partners() {
  return (
    <section className="relative bg-white section-spacing overflow-hidden">
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />

      <SectionContainer className="relative">
        <PartnersHeader />
      </SectionContainer>

      {/* Full-bleed marquee rows */}
      <div className="mt-12 lg:mt-14">
        <LogoMarquee row1={BRAND_LOGOS_ROW1} row2={BRAND_LOGOS_ROW2} />
      </div>

      <SectionContainer className="relative">
        <p className="mt-8 text-center font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gf-text-secondary/35">
          Certified partners and authorized installers of premium enterprise solutions
        </p>
      </SectionContainer>
    </section>
  );
}
