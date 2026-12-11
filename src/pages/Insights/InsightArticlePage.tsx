import { Link, useParams } from "react-router-dom";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { absoluteUrl, site } from "@/config/site";
import { getArticle } from "@/data/insights";
import { NotFoundPage } from "@/pages/NotFoundPage";

function isoDate(display: string): string {
  const parsed = new Date(display);
  if (Number.isNaN(parsed.getTime())) return display;
  return parsed.toISOString().slice(0, 10);
}

export function InsightArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  if (!article) return <NotFoundPage />;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: isoDate(article.date),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    image: absoluteUrl(images[article.image]),
    mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`),
  };

  return (
    <>
      <Seo
        title={`${article.seo.title} | ${site.name}`}
        description={article.seo.description}
        path={`/insights/${article.slug}`}
        type="article"
        jsonLd={jsonLd}
      />
      <PageHero
        eyebrow="Insights"
        title={article.title}
        description={article.summary}
        crumbs={[{ label: "Home", to: "/" }, { label: "Insights", to: "/insights" }, { label: article.title }]}
      />
      <article className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
          <SafeImage src={images[article.image]} alt={article.imageAlt} className="aspect-[16/9] w-full rounded-xl object-cover" priority />
          <p className="mt-6 text-sm text-muted">
            {article.date} · {article.readingTime} · {article.author}
          </p>
          <div className="mt-8 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading ?? section.paragraphs[0]}>
                {section.heading ? <h2 className="text-2xl font-semibold text-navy">{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-8 text-ink">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <aside className="mt-12 rounded-xl bg-mist p-6">
            <h2 className="text-lg font-semibold text-navy">Continue reading the site</h2>
            <ul className="mt-3 space-y-2">
              {article.related.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm font-semibold text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          </div>
        </Container>
      </article>
    </>
  );
}
