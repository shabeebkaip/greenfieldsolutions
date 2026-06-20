"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";
import { HeroContainer } from "@/components/layout/HeroContainer";
import { useScrolled } from "@/hooks/useScrolled";
import { NAV_ITEMS } from "@/constants/navigation";
import { MobileMenu } from "./MobileMenu";

/*
  Two visual modes:
  ─────────────────
  LIGHT panel — white glass, dark text
             — used over light/white sections
  DARK panel  — deep navy glass, white text
             — used over dark sections (CTA, Footer)

  Mode is determined by IntersectionObserver watching
  elements with [data-theme="dark"].
*/

export function Navbar() {
  const scrolled = useScrolled(48);
  const [hovered, setHovered] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Detect when the navbar overlaps a dark-themed section
  useEffect(() => {
    const NAVBAR_H = 89;

    const observe = () => {
      const darkEls = document.querySelectorAll<HTMLElement>('[data-theme="dark"]');
      if (!darkEls.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          setIsDark(entries.some((e) => e.isIntersecting));
        },
        {
          // Clip the root viewport to just the navbar strip
          rootMargin: `0px 0px -${window.innerHeight - NAVBAR_H}px 0px`,
          threshold: 0,
        }
      );

      darkEls.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    };

    const cleanup = observe();
    return cleanup;
  }, []);

  // Derived panel styles
  const panelLight = {
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    border: "1px solid rgba(0,0,0,0.07)",
    boxShadow: "0 2px 24px -4px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)",
  } as React.CSSProperties;

  const panelDark = {
    backgroundColor: "rgba(7,17,30,0.88)",
    backdropFilter: "blur(24px) saturate(160%)",
    WebkitBackdropFilter: "blur(24px) saturate(160%)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 2px 24px -4px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.2)",
  } as React.CSSProperties;

  const bracketColor = isDark
    ? "rgba(8,145,209,0.55)"
    : "rgba(8,145,209,0.45)";

  const sepColor = isDark
    ? "rgba(255,255,255,0.1)"
    : "rgba(0,0,0,0.1)";

  const linkBase = isDark
    ? "text-white/65 hover:text-white"
    : "text-gf-text-primary hover:text-gf-primary";

  return (
    <header
      role="banner"
      className="fixed left-0 right-0 top-0 z-50 h-[88px] flex items-center"
    >
      <HeroContainer className="w-full">

        <div
          className={cn(
            "relative flex items-center justify-between",
            "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "px-6 py-[14px]" : "px-0 py-0"
          )}
          style={scrolled ? (isDark ? panelDark : panelLight) : {}}
        >

          {/* Corner register marks */}
          <AnimatePresence>
            {scrolled && (
              <motion.div
                key="brackets"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 pointer-events-none"
                aria-hidden
              >
                <span className="absolute -top-px -left-px w-3.5 h-3.5 border-t border-l" style={{ borderColor: bracketColor }} />
                <span className="absolute -top-px -right-px w-3.5 h-3.5 border-t border-r" style={{ borderColor: bracketColor }} />
                <span className="absolute -bottom-px -left-px w-3.5 h-3.5 border-b border-l" style={{ borderColor: bracketColor }} />
                <span className="absolute -bottom-px -right-px w-3.5 h-3.5 border-b border-r" style={{ borderColor: bracketColor }} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Logo ──────────────────────────────────────────────── */}
          <Link
            href="/"
            aria-label="Green Field Solutions — home"
            className="shrink-0 relative z-10"
          >
            <Logo
              variant={isDark && scrolled ? "mark" : "full"}
              className={cn(
                "w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                scrolled ? "h-[38px]" : "h-[50px]"
              )}
            />
          </Link>

          {/* ── Desktop navigation ────────────────────────────────── */}
          <nav
            className="hidden lg:flex items-center relative z-10"
            aria-label="Main navigation"
          >
            {/* Left separator */}
            <div
              className={cn("mr-6 h-5 w-px transition-opacity duration-300", scrolled ? "opacity-100" : "opacity-0")}
              style={{ backgroundColor: sepColor }}
              aria-hidden
            />

            <ul className="flex items-center" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center px-4 py-2",
                      "text-[14px] font-semibold tracking-[0.015em]",
                      "transition-colors duration-200",
                      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gf-primary/30 focus-visible:rounded-sm",
                      linkBase
                    )}
                    onMouseEnter={() => setHovered(item.href)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {item.label}
                    {/* Bottom accent — slides in from left on hover */}
                    <span
                      className={cn(
                        "absolute bottom-0 left-4 right-4 h-[2px] origin-left",
                        "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        hovered === item.href ? "scale-x-100" : "scale-x-0"
                      )}
                      style={{ backgroundColor: "#0891D1" }}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right separator */}
            <div
              className={cn("ml-6 h-5 w-px transition-opacity duration-300", scrolled ? "opacity-100" : "opacity-0")}
              style={{ backgroundColor: sepColor }}
              aria-hidden
            />
          </nav>

          {/* ── CTA ───────────────────────────────────────────────── */}
          <div className="hidden lg:flex items-center relative z-10">
            <Link
              href="#contact"
              className={cn(
                "group/cta relative inline-flex items-center gap-2.5 overflow-hidden",
                "font-semibold tracking-[0.01em] whitespace-nowrap rounded-sm",
                "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gf-primary/40 focus-visible:ring-offset-1",
                scrolled ? "text-[13px] px-4 py-2" : "text-[14px] px-5 py-2.5"
              )}
              style={{
                background: "linear-gradient(135deg, #0891D1 0%, #22C55E 100%)",
                color: "#FFFFFF",
              }}
            >
              {/* Shine sweep */}
              <span
                className="absolute inset-0 translate-x-[-100%] group-hover/cta:translate-x-[100%] transition-transform duration-500"
                style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)" }}
                aria-hidden
              />
              <span className="relative">Request Consultation</span>
              <ArrowRight className="relative size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          {/* ── Mobile ────────────────────────────────────────────── */}
          <div className="lg:hidden relative z-10">
            <MobileMenu />
          </div>
        </div>
      </HeroContainer>
    </header>
  );
}
