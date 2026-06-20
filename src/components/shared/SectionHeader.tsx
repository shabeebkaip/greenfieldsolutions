import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter && "items-center text-center",
        className
      )}
    >
      {label && <span className="section-label">{label}</span>}
      <h2 className="heading-xl">{title}</h2>
      {description && (
        <p className={cn("body-lg", isCenter && "max-w-2xl")}>{description}</p>
      )}
    </div>
  );
}
