import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  light?: boolean;
};

export function Logo({ className, light = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill={light ? "#ffffff" : "#0B1220"} />
        <path d="M18 16h10v24h18v10H18V16z" fill={light ? "#0B1220" : "#06B6D4"} />
        <path d="M28 40h18v10H28z" fill="#2563EB" />
      </svg>
      <span className="leading-tight">
        <span className={cn("block font-display text-lg font-semibold tracking-tight", light ? "text-white" : "text-navy")}>
          Lognira
        </span>
        <span
          className={cn(
            "block text-[10px] font-semibold tracking-[0.2em] uppercase",
            light ? "text-slate-400" : "text-muted",
          )}
        >
          IT Solutions
        </span>
      </span>
    </span>
  );
}
