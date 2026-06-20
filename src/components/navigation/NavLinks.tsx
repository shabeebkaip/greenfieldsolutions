"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/constants/navigation";

interface NavLinksProps {
  variant?: "desktop" | "mobile";
  className?: string;
  onItemClick?: () => void;
}

export function NavLinks({
  variant = "desktop",
  className,
  onItemClick,
}: NavLinksProps) {
  const isDesktop = variant === "desktop";

  return (
    <nav aria-label="Main navigation" className={className}>
      <ul
        className={cn(
          "flex",
          isDesktop ? "flex-row items-center gap-8" : "flex-col items-center gap-8"
        )}
        role="list"
      >
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onItemClick}
              className={cn(
                "font-medium text-gf-text-primary transition-colors duration-200 hover:text-gf-primary",
                "focus-visible:outline-none focus-visible:underline focus-visible:decoration-gf-primary focus-visible:underline-offset-4",
                isDesktop
                  ? "text-[15px] font-semibold tracking-[0.02em]"
                  : "text-[1.75rem] tracking-tight font-semibold"
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
