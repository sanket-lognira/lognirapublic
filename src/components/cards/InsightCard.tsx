import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { Article } from "@/lib/types";

export function InsightCard({ article }: { article: Article }) {
  return (
    <article className="surface-card surface-card-hover overflow-hidden rounded-xl">
      <Link to={`/insights/${article.slug}`} className="block overflow-hidden">
        <SafeImage
          src={images[article.image]}
          alt={article.imageAlt}
          className="aspect-[16/9] w-full object-cover transition duration-500 hover:scale-[1.02]"
        />
      </Link>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
          {article.date} · {article.readingTime}
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-navy">
          <Link to={`/insights/${article.slug}`} className="transition hover:text-accent">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{article.summary}</p>
        <p className="mt-5 text-sm font-medium text-ink/80">{article.author}</p>
      </div>
    </article>
  );
}
