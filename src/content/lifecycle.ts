export interface LifecycleStage {
  number: string;
  title: string;
  description: string;
}

export const LIFECYCLE_HEADER = {
  eyebrow: "Delivery Lifecycle",
  heading: "From concept\nto operations.",
  subheading:
    "Green Field manages the full infrastructure lifecycle — from planning and engineering through deployment, commissioning, and long-term operational support.",
};

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Requirements gathering, site assessment, and stakeholder alignment.",
  },
  {
    number: "02",
    title: "Design & Engineering",
    description:
      "Architecture, specifications, and integration planning.",
  },
  {
    number: "03",
    title: "Deployment",
    description:
      "Implementation, installation, configuration, and testing.",
  },
  {
    number: "04",
    title: "Commissioning",
    description:
      "Validation, optimization, handover, and documentation.",
  },
  {
    number: "05",
    title: "Operations & Support",
    description:
      "Maintenance, monitoring, and lifecycle management.",
  },
];
