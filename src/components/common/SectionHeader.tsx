import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-2.5",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <div className={cn("h-1 w-12 bg-[#DF2026]", align === "center" && "mx-auto")} />
      <h2 className="text-2xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base text-neutral-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
