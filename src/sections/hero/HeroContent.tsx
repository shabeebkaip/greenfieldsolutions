import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { HeroCapabilities } from "./HeroCapabilities";
import { HERO_CONTENT } from "@/content/hero";

export function HeroContent() {
  return (
    <div className="flex flex-col w-full max-w-[720px]">

      {/* Badge */}
      <Reveal trigger="mount" delay={0.25}>
        <span className="inline-flex rounded-full border border-gf-primary/25 bg-gf-bg-accent px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-gf-primary">
          {HERO_CONTENT.badge}
        </span>
      </Reveal>

      {/* Headline — sized so each line breaks at the intended point */}
      <Reveal trigger="mount" delay={0.35} className="mt-5 lg:mt-6">
        <h1
          className="font-heading text-[2.25rem] font-semibold leading-[1.12] tracking-tight text-gf-text-primary sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.5rem] lg:tracking-tighter"
          style={{
            textShadow:
              "0 0 40px rgba(255,255,255,0.9), 0 2px 8px rgba(255,255,255,0.6)",
          }}
        >
          {HERO_CONTENT.headlineLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
      </Reveal>

      {/* Supporting text */}
      <Reveal trigger="mount" delay={0.50} className="mt-6 lg:mt-8">
        <p className="text-base leading-relaxed text-gf-text-secondary lg:text-[1.0625rem] max-w-[480px]">
          {HERO_CONTENT.supportingText}
        </p>
      </Reveal>

      {/* CTAs */}
      <Reveal trigger="mount" delay={0.62} className="mt-7 lg:mt-9">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="primary" size="xl" asChild>
            <Link href={HERO_CONTENT.primaryCta.href}>
              {HERO_CONTENT.primaryCta.label}
            </Link>
          </Button>
          <Button variant="secondary" size="xl" asChild>
            <Link href={HERO_CONTENT.secondaryCta.href}>
              {HERO_CONTENT.secondaryCta.label}
            </Link>
          </Button>
        </div>
      </Reveal>

      {/* Capabilities strip */}
      <Reveal trigger="mount" delay={0.76} className="mt-3">
        <HeroCapabilities />
      </Reveal>

    </div>
  );
}
