import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-[0.14em] text-cyan uppercase">{eyebrow}</p>
      ) : null}
      <h2 className={cn("mt-3 text-3xl font-semibold sm:text-4xl", light ? "text-white" : "text-navy")}>{title}</h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-7 sm:text-lg", light ? "text-slate-300" : "text-muted")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
