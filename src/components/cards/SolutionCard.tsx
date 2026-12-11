import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { Solution } from "@/lib/types";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <article className="surface-card surface-card-hover grid overflow-hidden rounded-xl md:grid-cols-[0.9fr_1.1fr]">
      <SafeImage
        src={images[solution.image]}
        alt={solution.imageAlt}
        className="h-full min-h-52 w-full object-cover"
      />
      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-navy sm:text-2xl">{solution.navLabel}</h3>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">{solution.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {solution.capabilities.slice(0, 3).map((item) => (
            <li
              key={item.title}
              className="rounded-md border border-line bg-mist px-3 py-1.5 text-xs font-medium tracking-wide text-ink"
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
    </article>
  );
}
