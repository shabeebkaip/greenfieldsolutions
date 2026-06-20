"use client";

import Image from "next/image";
import type { BrandLogo } from "@/content/partners";

function LogoCard({ logo }: { logo: BrandLogo }) {
  return (
    <div className="mx-3 flex items-center justify-center w-40 h-[72px] shrink-0 bg-white border border-black/[0.07] px-6 hover:border-gf-primary/25 hover:shadow-sm transition-all duration-300">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={120}
        height={48}
        className="max-w-full h-auto object-contain  hover:scale-105 transition-all duration-300"
        style={{ maxHeight: "38px" }}
      />
    </div>
  );
}

interface Props {
  row1: BrandLogo[];
  row2: BrandLogo[];
}

export function LogoMarquee({ row1, row2 }: Props) {
  return (
    <div className="space-y-3">
      {/* Row 1 — left */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent"
        />
        <div className="flex">
          <div className="flex animate-marquee">
            {[...row1, ...row1].map((logo, i) => (
              <LogoCard key={`r1-${i}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent"
        />
        <div className="flex">
          <div className="flex animate-marquee-reverse">
            {[...row2, ...row2].map((logo, i) => (
              <LogoCard key={`r2-${i}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
