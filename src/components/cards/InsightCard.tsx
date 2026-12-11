import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import { TiltCard } from "@/components/common/TiltCard";
import type { Article } from "@/lib/types";

export function InsightCard({ article }: { article: Article }) {
  return (
    <TiltCard as="article" className="surface-card overflow-hidden rounded-2xl" intensity={8}>
      <Link to={`/insights/${article.slug}`} className="block overflow-hidden">
        <SafeImage
          src={images[article.image]}
          alt={article.imageAlt}
          className="aspect-[16/9] w-full object-cover transition duration-700 group-hover/tilt:scale-[1.04]"
        />
      </Link>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
          {article.date} · {article.readingTime}
        </p>
        <h2 className="mt-3 text-2xl font-bold text-navy">
          <Link to={`/insights/${article.slug}`} className="transition hover:text-accent">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{article.summary}</p>
        <p className="mt-5 text-sm font-medium text-ink/80">{article.author}</p>
      </div>
    </TiltCard>
  );
}
