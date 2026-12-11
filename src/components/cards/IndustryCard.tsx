import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { Industry } from "@/lib/types";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link to={`/industries/${industry.slug}`} className="group relative block overflow-hidden rounded-2xl shadow-sm">
      <SafeImage
        src={images[industry.image]}
        alt={industry.imageAlt}
        className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="text-lg font-semibold text-white">{industry.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-slate-200">{industry.summary}</p>
      </div>
    </Link>
  );
}
