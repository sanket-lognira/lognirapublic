import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import { visionCards } from "@/data/vision";

export function VisionGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visionCards.map((card) => (
        <article key={card.href} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <SafeImage src={images[card.image]} alt={card.imageAlt} className="aspect-[16/10] w-full object-cover" />
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-lg font-semibold text-navy">{card.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">{card.summary}</p>
            <Link to={card.href} className="mt-4 text-sm font-semibold text-accent">
              View Details
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
