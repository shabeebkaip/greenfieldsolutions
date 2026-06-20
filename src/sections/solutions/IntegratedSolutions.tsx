import { SectionContainer } from "@/components/layout/SectionContainer";
import { IntegratedSolutionsHeader } from "./IntegratedSolutionsHeader";
import { InfrastructureBlueprint } from "./InfrastructureBlueprint";
import { CapabilityColumns } from "./CapabilityColumns";

export function IntegratedSolutions() {
  return (
    <section className="section-spacing bg-white">
      <SectionContainer>
        <IntegratedSolutionsHeader />
        <InfrastructureBlueprint />
        <CapabilityColumns />
      </SectionContainer>
    </section>
  );
}
