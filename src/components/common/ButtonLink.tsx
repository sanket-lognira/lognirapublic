import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-accent text-white shadow-[0_10px_24px_rgb(37_99_235_/_0.28)] hover:bg-accent-soft",
  secondary:
    "border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/16",
  light: "bg-white text-navy shadow-[0_12px_28px_rgb(15_23_42_/_0.22)] hover:bg-slate-50",
  ghost: "bg-transparent text-accent hover:bg-blue-50",
  navy: "bg-navy text-white shadow-[0_10px_24px_rgb(11_18_32_/_0.22)] hover:bg-navy-2",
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
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold tracking-wide transition duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
