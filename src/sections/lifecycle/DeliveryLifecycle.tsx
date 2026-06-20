"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Reveal } from "@/components/shared/Reveal";
import { LIFECYCLE_HEADER, LIFECYCLE_STAGES } from "@/content/lifecycle";

export function DeliveryLifecycle() {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.15 });
  const [activeStage, setActiveStage] = useState<number | null>(null);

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

      <SectionContainer>
        {/* Section header */}
        <div className="max-w-[600px]">
          <Reveal>
            <span className="section-label">{LIFECYCLE_HEADER.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.08} className="mt-4">
            <h2 className="heading-xl whitespace-pre-line">
              {LIFECYCLE_HEADER.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.16} className="mt-4">
            <p className="body-lg">{LIFECYCLE_HEADER.subheading}</p>
          </Reveal>
        </div>

        {/* ── Lifecycle stage grid ─────────────────────────────────── */}
        <div ref={gridRef} className="mt-12 lg:mt-16 relative">

          {/*
            Blueprint connector layer — desktop only, pointer-events-none
            ──────────────────────────────────────────────────────────────
            Architecture:
              1. Rail segments: one per stage, each spans exactly 20% of the
                 grid width. They abut perfectly → form one continuous line.
                 On hover, the active segment illuminates in brand-blue.
              2. Node markers: small squares centred at each column midpoint,
                 sitting ON the rail. Activate independently on hover.
              3. Tick marks: short vertical lines dropping from each node
                 into the card zone, acting as registration marks.
          */}
          <div
            aria-hidden
            className="hidden lg:block absolute inset-x-0 top-0 h-[52px] pointer-events-none z-10"
          >
            {/* 1 — Rail segments */}
            {LIFECYCLE_STAGES.map((_, i) => (
              <div
                key={`rail-${i}`}
                className="absolute top-[26px] h-px transition-colors duration-300"
                style={{
                  left: `${i * 20}%`,
                  width: "20%",
                  backgroundColor:
                    activeStage === i
                      ? "rgba(8,145,209,0.55)"
                      : "rgba(0,0,0,0.07)",
                }}
              />
            ))}

            {/* 2 + 3 — Node markers + tick marks */}
            {LIFECYCLE_STAGES.map((_, i) => {
              const isActive = activeStage === i;
              return (
                <div
                  key={`node-${i}`}
                  className="absolute"
                  style={{
                    left: `${i * 20 + 10}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  {/* Node — 7×7 square on the rail */}
                  <div
                    className="absolute w-[7px] h-[7px] border transition-all duration-300"
                    style={{
                      top: "23px",
                      left: "-3.5px",
                      borderColor: isActive
                        ? "rgba(8,145,209,0.85)"
                        : "rgba(0,0,0,0.16)",
                      backgroundColor: isActive
                        ? "rgba(8,145,209,0.12)"
                        : "#FFFFFF",
                    }}
                  />
                  {/* Tick — drops 20px into the card zone */}
                  <div
                    className="absolute w-px transition-colors duration-300"
                    style={{
                      top: "30px",
                      left: "-0.5px",
                      height: "22px",
                      backgroundColor: isActive
                        ? "rgba(8,145,209,0.45)"
                        : "rgba(0,0,0,0.07)",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Stage cards */}
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {LIFECYCLE_STAGES.map((stage, i) => {
              const isFirst = i === 0;
              const isLast = i === LIFECYCLE_STAGES.length - 1;
              const isActive = activeStage === i;

              return (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.05 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveStage(i)}
                  onMouseLeave={() => setActiveStage(null)}
                  className={[
                    "relative bg-white cursor-default",
                    // Mobile: horizontal separator between stacked cards
                    !isLast && "border-b border-black/[0.07]",
                    // Desktop: vertical separator, clear the mobile border
                    !isFirst && "lg:border-l lg:border-b-0",
                    isFirst && "lg:border-b-0",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {/* Reserve height for the connector layer above */}
                  <div className="hidden lg:block h-[52px]" aria-hidden />

                  {/* Stage content */}
                  <div className="relative overflow-hidden px-5 pb-6 lg:px-6 lg:pb-7">
                    {/* Watermark number — tints to brand on active */}
                    <span
                      aria-hidden
                      className="absolute -top-1 right-3 font-heading font-bold leading-none text-[5rem] select-none pointer-events-none transition-colors duration-300"
                      style={{
                        color: isActive
                          ? "rgba(8,145,209,0.08)"
                          : "rgba(0,0,0,0.025)",
                      }}
                    >
                      {stage.number}
                    </span>

                    {/* Mono number tag */}
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.22em] uppercase transition-colors duration-300"
                      style={{
                        color: isActive
                          ? "rgba(8,145,209,0.9)"
                          : "rgba(8,145,209,0.55)",
                      }}
                    >
                      <span
                        aria-hidden
                        className="inline-block w-1 h-1 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: isActive
                            ? "rgba(8,145,209,0.9)"
                            : "rgba(8,145,209,0.5)",
                          transform: isActive ? "scale(1.4)" : "scale(1)",
                        }}
                      />
                      {stage.number}
                    </span>

                    {/* Stage title */}
                    <h3
                      className="mt-3 font-heading font-bold leading-[1.15] tracking-tight text-[1.125rem] lg:text-[1.1875rem] transition-colors duration-300"
                      style={{
                        color: isActive ? "#0891D1" : "#0F172A",
                      }}
                    >
                      {stage.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="mt-2 text-[0.875rem] leading-[1.6] transition-colors duration-300"
                      style={{
                        color: isActive
                          ? "rgba(71,85,105,1)"
                          : "rgba(71,85,105,0.75)",
                      }}
                    >
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Engineering footer stamp */}
        <div className="mt-4 flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gf-text-secondary/30">
          <span>End-to-end delivery · KSA</span>
          <span className="tabular-nums">Stage 05 of 05</span>
        </div>
      </SectionContainer>
    </section>
  );
}
