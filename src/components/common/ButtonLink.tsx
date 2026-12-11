import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-accent text-white shadow-sm hover:bg-blue-700 focus-visible:outline-accent",
  secondary:
    "border border-white/30 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-white",
  light: "bg-white text-navy shadow-sm hover:bg-slate-100 focus-visible:outline-white",
  ghost: "bg-transparent text-accent hover:bg-blue-50 focus-visible:outline-accent",
  navy: "bg-navy text-white hover:bg-navy-2 focus-visible:outline-navy",
} as const;

type ButtonLinkProps = {
  to: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function ButtonLink({ to, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
