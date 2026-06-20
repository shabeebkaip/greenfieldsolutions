"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

// Approximate positions of major Riyadh towers in the image composition
// Calibrated to object-position: 65% center at 1440px viewport
const MARKERS = [
  { id: "m1", left: "72%", top: "35%", pulseDelay: 0 },
  { id: "m2", left: "67%", top: "42%", pulseDelay: 0.8 },
  { id: "m3", left: "76%", top: "44%", pulseDelay: 1.6 },
];

export function HeroBackground() {
  const { scrollY } = useScroll();
  // Image translates up at 0.3× scroll speed — parallax depth
  const y = useTransform(scrollY, [0, 700], [0, -105]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* ── Image + Ken Burns entrance ── */}
      <motion.div
        className="absolute inset-x-0 -top-[15%] -bottom-[15%]"
        style={{ y }}
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 9, ease: "easeOut" }}
      >
        <Image
          src="/images/hero/Hero-bg-v2.png"
          alt=""
          fill
          priority
          quality={90}
          className="object-cover"
          style={{ objectPosition: "65% center" }}
        />
      </motion.div>

      {/* ── Mobile: strong white blanket — image becomes texture only ── */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{ background: "rgba(255,255,255,0.86)" }}
      />

      {/* ── Desktop: white fade — holds content readable, opens to image ── */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.94) 12%, rgba(255,255,255,0.82) 26%, rgba(255,255,255,0.50) 40%, rgba(255,255,255,0.16) 54%, rgba(255,255,255,0.03) 64%, transparent 74%)",
        }}
      />

      {/* ── Brand atmosphere — very faint blue tint on content zone left edge ── */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(8,145,209,0.045) 0%, rgba(8,145,209,0.02) 25%, transparent 50%)",
        }}
      />

      {/* ── Focal depth — subtle luminance centred on the tower cluster ── */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "radial-gradient(ellipse 36% 50% at 74% 46%, rgba(255,255,255,0.11) 0%, transparent 70%)",
        }}
      />

      {/* ── Bottom vignette — deeper, smoother bleed into next section ── */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.52) 38%, rgba(255,255,255,0.14) 68%, transparent 100%)",
        }}
      />

      {/* ── Top atmospheric shadow — depth beneath the glass navbar ── */}
      <div
        className="absolute inset-x-0 top-0 h-28"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, transparent 100%)",
        }}
      />

      {/* ── Infrastructure markers — precision signal on major towers ── */}
      {MARKERS.map((marker) => (
        <motion.div
          key={marker.id}
          className="absolute hidden lg:block pointer-events-none"
          style={{
            left: marker.left,
            top: marker.top,
            width: 0,
            height: 0,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 + marker.pulseDelay * 0.4, duration: 0.9 }}
        >
          {/* Expanding pulse ring */}
          <motion.div
            className="absolute rounded-full border border-gf-primary/55"
            style={{ width: 22, height: 22, top: -11, left: -11 }}
            animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
            transition={{
              duration: 4.2,
              delay: marker.pulseDelay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          {/* Static center dot */}
          <div
            className="absolute rounded-full bg-gf-primary"
            style={{ width: 6, height: 6, top: -3, left: -3, opacity: 0.72 }}
          />
        </motion.div>
      ))}
    </div>
  );
}
