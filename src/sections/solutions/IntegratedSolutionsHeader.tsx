import { Reveal } from "@/components/shared/Reveal";

export function IntegratedSolutionsHeader() {
  return (
    <div className="mb-5 lg:mb-7 max-w-[540px]">
      <Reveal>
        <span className="section-label">Solutions</span>
      </Reveal>
      <Reveal delay={0.08} className="mt-4">
        <h2 className="heading-xl">
          Four Disciplines.<br />
          One Integrated Partner.
        </h2>
      </Reveal>
      <Reveal delay={0.16} className="mt-4">
        <p className="body-lg">
          Engineered and integrated as a single system — not assembled from separate vendors.
        </p>
      </Reveal>
    </div>
  );
}
