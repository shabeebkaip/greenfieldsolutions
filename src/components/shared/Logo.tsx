import Image from "next/image";
import { cn } from "@/lib/utils";

const LOGO_SRC = {
  full: "/logos/Green%20Field%20White%20Background.png",
  mark: "/logos/Green%20Field%20Black%20Background.png",
} as const;

interface LogoProps {
  variant?: "full" | "mark";
  className?: string;
}

export function Logo({ variant = "full", className }: LogoProps) {
  return (
    <Image
      src={LOGO_SRC[variant]}
      alt="Green Field Solutions"
      width={200}
      height={48}
      className={cn("h-auto w-auto object-contain", className)}
      priority
    />
  );
}
