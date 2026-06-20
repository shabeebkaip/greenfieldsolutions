"use client";

import { Fragment, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ChevronRight,
  Landmark,
  HeartPulse,
  GraduationCap,
  Hotel,
  Building2,
  Factory,
  Server,
  RadioTower,
  type LucideIcon,
} from "lucide-react";
import { INDUSTRIES } from "@/content/industries";

const ICON_MAP: Record<string, LucideIcon> = {
  Government: Landmark,
  Healthcare: HeartPulse,
  Education: GraduationCap,
  Hospitality: Hotel,
  "Commercial Buildings": Building2,
  "Industrial Facilities": Factory,
  "Data Centers": Server,
  "Smart Cities": RadioTower,
};

export function IndustriesIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div ref={ref} className="relative">
      {/* Index header strip — drafting reference */}
      <div className="flex items-end justify-between px-3 sm:px-4 lg:px-6 pb-3 lg:pb-4 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gf-text-secondary/50">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block w-1 h-1 bg-gf-primary/70 rounded-full"
          />
          <span>Sector Index</span>
        </span>
        <span className="tabular-nums">
          08 <span className="opacity-40">/</span> 08
          <span className="mx-2 opacity-40">·</span>
          KSA
        </span>
      </div>

      {/* Directory frame with corner brackets */}
      <div className="relative border-t border-b border-black/[0.08]">
        {/* Corner brackets — top-left */}
        <span
          aria-hidden
          className="absolute -top-px -left-px w-2.5 h-2.5 border-t-[1.5px] border-l-[1.5px] border-gf-primary/55"
        />
        {/* top-right */}
        <span
          aria-hidden
          className="absolute -top-px -right-px w-2.5 h-2.5 border-t-[1.5px] border-r-[1.5px] border-gf-primary/55"
        />
        {/* bottom-left */}
        <span
          aria-hidden
          className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b-[1.5px] border-l-[1.5px] border-gf-primary/55"
        />
        {/* bottom-right */}
        <span
          aria-hidden
          className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b-[1.5px] border-r-[1.5px] border-gf-primary/55"
        />

        {INDUSTRIES.map((industry, i) => {
          const Icon = ICON_MAP[industry.name];
          const isLast = i === INDUSTRIES.length - 1;
          return (
            <motion.div
              key={industry.number}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.55,
                delay: 0.04 + i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`
                group relative
                bg-white
                ${isLast ? "" : "border-b border-black/[0.08]"}
                transition-colors duration-300 ease-out
                hover:bg-[rgba(8,145,209,0.045)]
              `}
            >
              {/* Left-edge brand rule — slides in on hover */}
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

              <article
                className="
                  grid items-start
                  grid-cols-[auto_auto_1fr_auto]
                  gap-x-5 sm:gap-x-6 lg:gap-x-8 xl:gap-x-10
                  py-7 lg:py-9 xl:py-10
                  pl-3 sm:pl-4 lg:pl-6 pr-2 sm:pr-3 lg:pr-4
                "
              >
                {/* Number column with hairline indicator */}
                <div className="mt-[14px] lg:mt-[18px] flex flex-col items-start">
                  <span
                    className="
                      font-mono text-[0.8125rem] font-medium tracking-[0.08em]
                      text-gf-primary/85
                      transition-colors duration-300 ease-out
                      group-hover:text-gf-primary
                    "
                  >
                    {industry.number}
                  </span>
                  <span
                    aria-hidden
                    className="
                      mt-1.5 h-px w-3
                      bg-gf-primary/40
                      origin-left scale-x-0
                      transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-hover:scale-x-100
                    "
                  />
                </div>

                {/* Icon tile */}
                <div
                  className="
                    relative
                    mt-[6px] lg:mt-[8px]
                    flex items-center justify-center
                    w-[42px] h-[42px] lg:w-[48px] lg:h-[48px]
                    rounded-[3px]
                    border border-black/[0.10] bg-white
                    transition-colors duration-300 ease-out
                    group-hover:border-gf-primary/45
                    group-hover:bg-[rgba(8,145,209,0.06)]
                  "
                >
                  {/* Tile corner tick — top-right (drafting cue) */}
                  <span
                    aria-hidden
                    className="
                      absolute top-0 right-0
                      w-[6px] h-[6px]
                      border-t border-r border-gf-primary
                      opacity-0
                      transition-opacity duration-300 ease-out
                      group-hover:opacity-100
                    "
                  />
                  {/* Tile corner tick — bottom-left */}
                  <span
                    aria-hidden
                    className="
                      absolute bottom-0 left-0
                      w-[6px] h-[6px]
                      border-b border-l border-gf-primary
                      opacity-0
                      transition-opacity duration-300 ease-out
                      group-hover:opacity-100
                    "
                  />
                  {Icon ? (
                    <Icon
                      size={20}
                      strokeWidth={1.6}
                      className="
                        text-gf-text-secondary/80
                        transition-colors duration-300 ease-out
                        group-hover:text-gf-primary
                      "
                    />
                  ) : null}
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <h3
                    className="
                      font-heading font-semibold tracking-tight leading-[1.08]
                      text-gf-text-primary
                      text-[1.5rem] sm:text-[1.625rem] lg:text-[1.875rem] xl:text-[2rem]
                    "
                  >
                    {industry.name}
                  </h3>
                  <p
                    className="
                      mt-2.5 lg:mt-3
                      text-[0.9375rem] lg:text-[1rem]
                      leading-[1.6]
                      text-gf-text-secondary
                      max-w-[640px]
                    "
                  >
                    {industry.description}
                  </p>

                  {/* Applications strip */}
                  <div
                    className="
                      mt-4 lg:mt-5
                      flex flex-wrap items-center
                      font-mono text-[0.6875rem] uppercase tracking-[0.14em]
                      text-gf-text-secondary/55
                      transition-colors duration-300 ease-out
                      group-hover:text-gf-primary/85
                    "
                  >
                    {industry.applications.map((app, idx) => (
                      <Fragment key={app}>
                        {idx > 0 && (
                          <span
                            aria-hidden
                            className="mx-3 lg:mx-4 opacity-50 select-none"
                          >
                            ·
                          </span>
                        )}
                        <span>{app}</span>
                      </Fragment>
                    ))}
                  </div>
                </div>

                {/* Arrow column with rail */}
                <div className="mt-[14px] lg:mt-[20px] flex flex-col items-center">
                  <span
                    aria-hidden
                    className="
                      inline-flex items-center justify-center
                      w-9 h-9
                      text-gf-text-secondary/35
                      transition-[color,transform] duration-300 ease-out
                      group-hover:text-gf-primary
                      group-hover:translate-x-1
                    "
                  >
                    <ChevronRight size={20} strokeWidth={1.8} />
                  </span>
                  <span
                    aria-hidden
                    className="
                      mt-1 h-px w-5
                      bg-gf-primary/35
                      origin-right scale-x-0
                      transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-hover:scale-x-100
                    "
                  />
                </div>
              </article>
            </motion.div>
          );
        })}
      </div>

      {/* Footer drafting reference */}
      <div className="px-3 sm:px-4 lg:px-6 pt-3 lg:pt-4 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gf-text-secondary/40">
        <span>End of Index</span>
      </div>
    </div>
  );
}
