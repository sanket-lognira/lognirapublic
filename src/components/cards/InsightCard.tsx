import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { Article } from "@/lib/types";

export function InsightCard({ article }: { article: Article }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <Link to={`/insights/${article.slug}`}>
        <SafeImage src={images[article.image]} alt={article.imageAlt} className="aspect-[16/9] w-full object-cover" />
      </Link>
      <div className="p-6">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">
          {article.date} · {article.readingTime}
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-navy">
          <Link to={`/insights/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">{article.summary}</p>
        <p className="mt-4 text-sm text-ink">{article.author}</p>
      </div>
    </article>
  );
}
