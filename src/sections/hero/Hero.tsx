import { HeroContainer } from "@/components/layout/HeroContainer";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroContent } from "./HeroContent";

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden flex items-center">
      <HeroBackground />
      <HeroContainer className="relative z-10">
        <HeroContent />
      </HeroContainer>
    </section>
  );
}
