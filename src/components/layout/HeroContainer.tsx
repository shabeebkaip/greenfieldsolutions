import { cn } from "@/lib/utils";

interface HeroContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroContainer({ children, className }: HeroContainerProps) {
  return (
    <div className={cn("hero-container", className)}>
      {children}
    </div>
  );
}
