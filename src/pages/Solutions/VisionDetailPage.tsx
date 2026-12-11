import { Link, useParams } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { PointGrid } from "@/components/sections/PointGrid";
import { site } from "@/config/site";
import { getVisionSolution } from "@/data/vision";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function VisionDetailPage() {
  const { slug } = useParams();
  const item = getVisionSolution(slug);
  if (!item) return <NotFoundPage />;

  return (
    <>
      <Seo title={`${item.seo.title} | ${site.name}`} description={item.seo.description} path={`/solutions/vision/${item.slug}`} />
      <PageHero
        eyebrow="Computer vision"
        title={item.title}
        description={item.summary}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Solutions", to: "/solutions" },
          { label: item.title },
        ]}
        image={item.image}
        imageAlt={item.imageAlt}
        background
      />
      <section className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy">Overview</h2>
            <p className="mt-4 text-base leading-7 text-muted">{item.description}</p>
          </div>
        </Container>
      </section>
      <PointGrid title="What teams use it for" items={item.capabilities} muted />
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Business benefits</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {item.benefits.map((benefit) => (
              <li key={benefit} className="rounded-xl border border-line px-5 py-4 text-sm leading-6 text-ink">
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Related:{" "}
            <Link to={item.relatedHref} className="font-semibold text-accent">
              {item.relatedLabel}
            </Link>
          </p>
        </Container>
      </section>
      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(item.title)}`} primaryLabel="Request a Demo" />
    </>
  );
}
