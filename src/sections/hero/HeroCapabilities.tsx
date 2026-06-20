import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    domain: "Infrastructure",
    qualifier: "Enterprise Grade",
  },
  {
    domain: "Security",
    qualifier: "Zero-Trust",
  },
  {
    domain: "Integration",
    qualifier: "End-to-End",
  },
  {
    domain: "Support",
    qualifier: "Mission-Critical",
  },
] as const;

export function HeroCapabilities() {
  return (
    <div className="mt-10 border-y border-gf-primary/[0.12] py-[18px]">
      <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4">
        {CAPABILITIES.map((cap, i) => (
          <div
            key={cap.domain}
            className={cn(
              "flex flex-col gap-[5px]",
              i > 0 && "sm:border-l sm:border-gf-primary/[0.12] sm:pl-6"
            )}
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gf-primary/80">
              {cap.domain}
            </p>
            <p className="text-[15px] font-semibold leading-snug text-gf-text-primary">
              {cap.qualifier}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
