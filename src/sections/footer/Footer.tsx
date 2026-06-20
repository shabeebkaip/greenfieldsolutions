import Link from "next/link";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Reveal } from "@/components/shared/Reveal";
import { Logo } from "@/components/shared/Logo";

const NAV_LINKS = [
  { label: "Solutions", href: "#solutions" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const CAPABILITIES = [
  "Enterprise Infrastructure",
  "Security Systems",
  "Data Centers",
  "Smart Buildings",
];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ backgroundColor: "#07111E" }}
    >
      {/* ── Background layer ─────────────────────────────────────── */}

      {/* Micro-grid — lighter than CTA to differentiate the two dark sections */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(8,145,209,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,145,209,0.022) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top separator — brand-blue gradient, same as CTA/solutions sections */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(8,145,209,0.2) 25%, rgba(8,145,209,0.2) 75%, transparent)",
        }}
      />

      {/* ── Main body ────────────────────────────────────────────── */}
      <SectionContainer>
        <div className="relative py-20 lg:py-28">

          {/* Corner register marks — document-zone brackets */}
          <span
            aria-hidden
            className="absolute -top-px -left-px w-3 h-3 border-t border-l"
            style={{ borderColor: "rgba(8,145,209,0.32)" }}
          />
          <span
            aria-hidden
            className="absolute -top-px -right-px w-3 h-3 border-t border-r"
            style={{ borderColor: "rgba(8,145,209,0.32)" }}
          />

          {/*
            Three-column editorial grid
            ────────────────────────────
            Left  — 2fr  Company brand + capabilities + one-liner
            Center — 1fr  Navigation index
            Right  — 1.5fr  Contact details
          */}
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[2fr_1fr_1.5fr] lg:gap-10 xl:gap-16">

            {/* ── Left — Brand block ──────────────────────────────── */}
            <Reveal className="flex flex-col gap-8">
              {/* Logo */}
              <div>
                <Logo variant="mark" className="h-[44px]" />

                {/* Capabilities — mono tag list */}
                <div className="mt-5 flex flex-col gap-[0.4rem]">
                  {CAPABILITIES.map((cap) => (
                    <div key={cap} className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className="inline-block w-px h-3 shrink-0"
                        style={{ backgroundColor: "rgba(8,145,209,0.25)" }}
                      />
                      <span
                        className="font-mono text-[0.5625rem] tracking-[0.18em] uppercase"
                        style={{ color: "rgba(255,255,255,0.3)" }}
                      >
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hairline + one-liner statement */}
              <div>
                <div
                  className="h-px mb-5"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
                />
                <p
                  style={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,0.32)",
                    fontStyle: "italic",
                  }}
                >
                  Engineering mission-critical environments across Saudi Arabia.
                </p>
              </div>
            </Reveal>

            {/* ── Center — Navigation index ───────────────────────── */}
            <Reveal delay={0.1} className="flex flex-col gap-5">
              {/* Section label */}
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="inline-block w-1 h-1 rounded-full"
                  style={{ backgroundColor: "rgba(8,145,209,0.55)" }}
                />
                <span
                  className="font-mono text-[0.5625rem] tracking-[0.22em] uppercase"
                  style={{ color: "rgba(8,145,209,0.55)" }}
                >
                  Navigation
                </span>
              </div>

              <nav aria-label="Footer navigation">
                <ul className="flex flex-col gap-3">
                  {NAV_LINKS.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="inline-flex items-center gap-2 text-[0.9375rem] text-white/50 transition-colors duration-200 hover:text-white/90"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>

            {/* ── Right — Contact details ─────────────────────────── */}
            <Reveal delay={0.2}>
              {/*
                Margin rule — same border-l convention as CompanyProfile
                and CTA right columns, adapted for dark background
              */}
              <div
                className="relative flex flex-col gap-5 pl-7 lg:pl-8"
                style={{ borderLeft: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Corner register marks on the margin rule */}
                <span
                  aria-hidden
                  className="absolute -top-px -left-px w-2 h-2 border-t border-l"
                  style={{ borderColor: "rgba(8,145,209,0.32)" }}
                />
                <span
                  aria-hidden
                  className="absolute -bottom-px -left-px w-2 h-2 border-b border-l"
                  style={{ borderColor: "rgba(8,145,209,0.32)" }}
                />

                {/* Section label */}
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className="inline-block w-1 h-1 rounded-full"
                    style={{ backgroundColor: "rgba(8,145,209,0.55)" }}
                  />
                  <span
                    className="font-mono text-[0.5625rem] tracking-[0.22em] uppercase"
                    style={{ color: "rgba(8,145,209,0.55)" }}
                  >
                    Contact
                  </span>
                </div>

                {/* Address */}
                <div>
                  <p
                    className="font-mono text-[0.6875rem] tracking-[0.08em]"
                    style={{ color: "rgba(255,255,255,0.32)" }}
                  >
                    Riyadh, Saudi Arabia
                  </p>
                </div>

                {/* Email */}
                <a
                  href="mailto:fasal@greenfieldsolutions.tech"
                  className="text-[0.9375rem] text-white/60 transition-colors duration-200 hover:text-white/90"
                >
                  fasal@greenfieldsolutions.tech
                </a>

                {/* Phone */}
                <a
                  href="tel:+966509385672"
                  className="font-mono text-[0.75rem] tracking-[0.06em] transition-colors duration-200 hover:text-white/90"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  +966 50 938 5672
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </SectionContainer>

      {/* ── Bottom bar ───────────────────────────────────────────── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <SectionContainer>
          <div className="py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Location metadata — left */}
            <div
              className="flex items-center gap-4 font-mono text-[0.5rem] tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,255,255,0.18)" }}
            >
              <span>Riyadh · KSA</span>
            </div>

            {/* Legal — right */}
            <div
              className="flex items-center gap-2.5 font-mono text-[0.5rem] tracking-[0.14em] uppercase"
              style={{ color: "rgba(255,255,255,0.18)" }}
            >
              <span>© Green Field Solutions Co.</span>
              <span
                className="w-px h-2.5"
                style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              />
              <span>All Rights Reserved.</span>
            </div>
          </div>
        </SectionContainer>
      </div>
    </footer>
  );
}
