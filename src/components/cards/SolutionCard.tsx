import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { Solution } from "@/lib/types";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[0.85fr_1.15fr]">
      <SafeImage src={images[solution.image]} alt={solution.imageAlt} className="h-full min-h-48 w-full object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-navy">{solution.navLabel}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{solution.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {solution.capabilities.slice(0, 3).map((item) => (
            <li key={item.title} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink">
              {item.title}
            </li>
          ))}
        </ul>
        <Link to={`/solutions/${solution.slug}`} className="mt-5 inline-flex text-sm font-semibold text-accent">
          View Solution
        </Link>
      </div>
    </article>
  );
}
