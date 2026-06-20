export interface HeroContent {
  badge: string;
  headlineLines: string[];
  supportingText: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_CONTENT: HeroContent = {
  badge: "SMART INFRASTRUCTURE SOLUTIONS",
  headlineLines: ["Engineering Tomorrow's", "Connected Infrastructure"],
  supportingText:
    "Green Field Solutions designs, deploys, and supports mission-critical infrastructure that keeps organizations connected, secure, and ready for growth.",
  primaryCta: { label: "Explore Solutions", href: "/solutions" },
  secondaryCta: { label: "Request Consultation", href: "/contact" },
};
