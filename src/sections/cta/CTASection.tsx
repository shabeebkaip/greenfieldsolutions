"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#07111E" }}
    >
      {/* ── Background drafting layer ───────────────────────────────── */}

      {/* Micro-grid — slightly reduced opacity for less uniformity */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(8,145,209,0.026) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,145,209,0.026) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Vertical drafting guides — simulate engineering drawing column markers */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 w-px pointer-events-none"
        style={{ left: "21%", backgroundColor: "rgba(8,145,209,0.052)" }}
      />
      <div
        aria-hidden
        className="absolute top-0 bottom-0 w-px pointer-events-none"
        style={{ left: "66%", backgroundColor: "rgba(8,145,209,0.032)" }}
      />

      {/* Horizontal reference line — mid-section axis */}
      <div
        aria-hidden
        className="absolute inset-x-0 h-px pointer-events-none"
        style={{ top: "50%", backgroundColor: "rgba(8,145,209,0.022)" }}
      />

      {/* Registration cross — left guide × horizontal axis */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "21%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "20px",
          height: "20px",
        }}
      >
        <div
          className="absolute top-1/2 left-0 right-0 h-px"
          style={{ backgroundColor: "rgba(8,145,209,0.14)" }}
        />
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px"
          style={{ backgroundColor: "rgba(8,145,209,0.14)" }}
        />
      </div>

      {/* Registration cross — right guide × horizontal axis */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "66%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "14px",
          height: "14px",
        }}
      >
        <div
          className="absolute top-1/2 left-0 right-0 h-px"
          style={{ backgroundColor: "rgba(8,145,209,0.1)" }}
        />
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px"
          style={{ backgroundColor: "rgba(8,145,209,0.1)" }}
        />
      </div>

      {/* Grid coordinate labels — engineering drawing convention */}
      <span
        aria-hidden
        className="absolute font-mono pointer-events-none select-none"
        style={{
          left: "21%",
          top: 10,
          transform: "translateX(-50%)",
          fontSize: "0.4375rem",
          letterSpacing: "0.16em",
          color: "rgba(8,145,209,0.22)",
        }}
      >
        A
      </span>
      <span
        aria-hidden
        className="absolute font-mono pointer-events-none select-none"
        style={{
          left: "66%",
          top: 10,
          transform: "translateX(-50%)",
          fontSize: "0.4375rem",
          letterSpacing: "0.16em",
          color: "rgba(8,145,209,0.15)",
        }}
      >
        B
      </span>
      <span
        aria-hidden
        className="absolute font-mono pointer-events-none select-none"
        style={{
          left: 10,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "0.4375rem",
          letterSpacing: "0.16em",
          color: "rgba(8,145,209,0.16)",
        }}
      >
        01
      </span>

      {/* Hairline top separator */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(8,145,209,0.22) 25%, rgba(8,145,209,0.22) 75%, transparent)",
        }}
      />

      {/* ── Section content ─────────────────────────────────────────── */}

      <SectionContainer>
        <div ref={ref} className="section-spacing">

          {/*
            Two-column editorial grid — 60 / 40
            ─────────────────────────────────────
            Left  — Eyebrow + headline
            Right — Body · credibility line · CTA · stamps,
                    anchored by the left margin rule (CompanyProfile pattern)
          */}
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 xl:gap-20 items-start">

            {/* ── Left column ─────────────────────────────────────────── */}
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex items-center gap-3"
              >
                <span
                  aria-hidden
                  className="inline-block w-1 h-1 rounded-full"
                  style={{ backgroundColor: "rgba(8,145,209,0.6)" }}
                />
                <span
                  className="font-mono text-[0.625rem] tracking-[0.22em] uppercase"
                  style={{ color: "rgba(8,145,209,0.6)" }}
                >
                  Ready to Engage
                </span>
              </motion.div>

              {/* Headline — reduced ~13% from previous scale */}
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="mt-7 font-heading font-bold leading-[1.08]"
                style={{
                  fontSize: "clamp(2.375rem, 3vw + 0.5rem, 3.75rem)",
                  letterSpacing: "-0.024em",
                  color: "#FFFFFF",
                }}
              >
                Let&rsquo;s discuss
                <br />
                <span style={{ color: "rgba(255,255,255,0.48)" }}>
                  your requirements.
                </span>
              </motion.h2>
            </div>

            {/* ── Right column ─────────────────────────────────────────── */}
            {/*
              Left margin rule: adapts the CompanyProfile "briefing document"
              convention for the dark background — white at very low opacity.
            */}
            <div
              className="relative pl-7 lg:pl-8 flex flex-col gap-6 lg:pt-[5px]"
              style={{ borderLeft: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Corner register marks on the margin rule */}
              <span
                className="absolute -top-px -left-px w-2 h-2 border-t border-l"
                style={{ borderColor: "rgba(8,145,209,0.35)" }}
              />
              <span
                className="absolute -bottom-px -left-px w-2 h-2 border-b border-l"
                style={{ borderColor: "rgba(8,145,209,0.35)" }}
              />

              {/* Body */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                style={{
                  fontSize: "clamp(0.9375rem, 0.35vw + 0.75rem, 1.0625rem)",
                  lineHeight: 1.74,
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                From enterprise networks and security systems to data centers,
                smart buildings, and integrated infrastructure environments, our
                engineering team is ready to help define the right solution.
              </motion.p>

              {/* Credibility line — hairline separator + sector tags */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.24 }}
              >
                <div
                  className="mb-3 h-px"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                />
                <span
                  className="font-mono text-[0.5625rem] tracking-[0.18em] uppercase"
                  style={{ color: "rgba(255,255,255,0.22)" }}
                >
                  Government · Healthcare · Education · Data Centers
                </span>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              >
                <Button variant="primary" size="xl" className="gap-2.5">
                  Schedule a Consultation
                  <ArrowRight className="size-4" />
                </Button>
              </motion.div>

              {/* Location stamp */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="font-mono text-[0.625rem] tracking-[0.16em] uppercase"
                style={{ color: "rgba(255,255,255,0.18)" }}
              >
                <span>Riyadh · Saudi Arabia</span>
              </motion.div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
