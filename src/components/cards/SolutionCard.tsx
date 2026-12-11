import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import { TiltCard } from "@/components/common/TiltCard";
import type { Solution } from "@/lib/types";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <TiltCard as="article" className="surface-card grid overflow-hidden rounded-2xl md:grid-cols-[0.9fr_1.1fr]" intensity={8}>
      <div className="relative min-h-52 overflow-hidden">
        <SafeImage
          src={images[solution.image]}
          alt={solution.imageAlt}
          className="h-full min-h-52 w-full object-cover transition duration-700 group-hover/tilt:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/10 md:bg-gradient-to-l" />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-xl font-bold text-navy sm:text-2xl">{solution.navLabel}</h3>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">{solution.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {solution.capabilities.slice(0, 3).map((item) => (
            <li
              key={item.title}
              className="rounded-lg border border-line bg-mist/90 px-3 py-1.5 text-xs font-semibold tracking-wide text-ink shadow-[0_4px_10px_rgb(15_23_42_/_0.04)]"
            >
              {item.title}
            </li>
          ))}
        </ul>
        <Link
          to={`/solutions/${solution.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent transition hover:gap-3"
        >
          View Solution <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </TiltCard>
  );
}
