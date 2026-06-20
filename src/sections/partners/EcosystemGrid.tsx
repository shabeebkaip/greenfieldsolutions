"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { EcosystemCard } from "@/content/partners";

interface Props {
  cards: EcosystemCard[];
}

export function EcosystemGrid({ cards }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/[0.06]"
    >
      {cards.map((card, i) => (
        <motion.div
          key={card.number}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.55,
            delay: 0.04 + i * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            group relative bg-white overflow-hidden
            hover:bg-[rgba(8,145,209,0.022)]
            transition-colors duration-300 ease-out
            p-8 lg:p-10 xl:p-12
            flex flex-col gap-7
          "
        >
          {/* Left-edge hover rule */}
          <span
            aria-hidden
            className="
              absolute left-0 top-0 h-full w-[2px]
              origin-center scale-y-0
              bg-gf-primary
              transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]
              group-hover:scale-y-100
            "
          />

          {/* Card header */}
          <div>
            <span className="font-mono text-[0.625rem] tracking-[0.22em] uppercase text-gf-primary/55">
              {card.number}
            </span>
            <h3 className="mt-3 font-heading font-semibold leading-[1.08] text-gf-text-primary text-[1.375rem] lg:text-[1.5rem]">
              {card.name}
            </h3>
            <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-gf-text-secondary">
              {card.description}
            </p>
          </div>

          {/* Separator */}
          <div className="h-px bg-black/[0.07]" />

          {/* Partners — 2-column grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {card.partners.map((partner) => (
              <span
                key={partner}
                className="
                  text-[0.875rem] leading-[1.35] text-gf-text-primary/75
                  transition-colors duration-200
                  group-hover:text-gf-text-primary/90
                "
              >
                {partner}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
