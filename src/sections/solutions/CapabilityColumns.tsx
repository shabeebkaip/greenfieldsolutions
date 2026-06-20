import Link from "next/link";
import { SOLUTION_DOMAINS } from "@/content/solutions";

export function CapabilityColumns() {
  return (
    <div className="mt-10 lg:mt-12 border-t border-black/[0.08]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/[0.07]">
        {SOLUTION_DOMAINS.map((domain, i) => (
          <div key={domain.id} className="bg-white py-8 px-6 lg:px-7 xl:px-8">
            <span
              className="block font-mono text-[0.7rem] tracking-[0.1em]"
              style={{ color: "rgba(8,145,209,0.7)" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <h3 className="heading-md mt-2.5">{domain.label}</h3>

            <p className="section-label mt-1.5">{domain.tagline}</p>

            <ul className="mt-5 space-y-2">
              {domain.capabilities.map(cap => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-gf-text-secondary"
                >
                  <span
                    className="mt-[2px] shrink-0 text-[0.8rem] font-medium"
                    style={{ color: "rgba(8,145,209,0.6)" }}
                    aria-hidden
                  >
                    →
                  </span>
                  {cap}
                </li>
              ))}
            </ul>

            <Link
              href={domain.href}
              className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gf-primary hover:underline hover:underline-offset-4 transition-all duration-150 focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4"
            >
              Explore
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
                <path d="M1.5 6.5h10M8 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
