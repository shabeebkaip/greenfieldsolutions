import { SectionContainer } from "@/components/layout/SectionContainer";
import { IndustriesHeader } from "./IndustriesHeader";
import { IndustriesIndex } from "./IndustriesIndex";

export function Industries() {
  return (
    <section className="relative bg-white section-spacing overflow-hidden">
      {/* Blueprint backdrop — subtle architectural plan */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/industries/bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.2,
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      />

      {/* Subtle directional depth — barely-there wash from top-right */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 90% 0%, rgba(8,145,209,0.025) 0%, transparent 60%)",
        }}
      />

      {/* Hairline drafting baselines at section extremes */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/[0.05] to-transparent pointer-events-none"
      />

      <SectionContainer className="relative">
        <IndustriesHeader />

        <div className="mt-12 lg:mt-16 xl:mt-20">
          <IndustriesIndex />
        </div>
      </SectionContainer>
    </section>
  );
}
