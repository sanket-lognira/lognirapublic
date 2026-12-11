import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import { TiltCard } from "@/components/common/TiltCard";
import type { Industry } from "@/lib/types";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <TiltCard className="rounded-2xl" intensity={11}>
      <Link
        to={`/industries/${industry.slug}`}
        className="group relative block overflow-hidden rounded-2xl shadow-[0_20px_48px_rgb(15_23_42_/_0.16)] ring-1 ring-navy/10"
      >
        <SafeImage
          src={images[industry.image]}
          alt={industry.imageAlt}
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/5" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">{industry.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-200/90">{industry.summary}</p>
          <span className="mt-4 inline-flex rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-[0.14em] text-cyan uppercase backdrop-blur-sm ring-1 ring-white/15">
            Explore
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
