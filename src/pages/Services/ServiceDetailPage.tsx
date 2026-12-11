import { Link, useParams } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { VisionGrid } from "@/components/sections/VisionGrid";
import { PointGrid } from "@/components/sections/PointGrid";
import { absoluteUrl, site } from "@/config/site";
import { getService } from "@/data/services";
import { getSolution } from "@/data/solutions";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundPage />;

  const related = service.relatedSolutions
    .map((item) => getSolution(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <Seo title={`${service.seo.title} | ${site.name}`} description={service.seo.description} path={`/services/${service.slug}`} jsonLd={jsonLd} />
      <PageHero
        eyebrow="Services"
        title={service.title}
        description={service.summary}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.navLabel }]}
        image={service.image}
        imageAlt={service.imageAlt}
      />
      <section className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy">Overview</h2>
            <p className="mt-4 text-base leading-7 text-muted">{service.overview}</p>
          </div>
        </Container>
      </section>
      <PointGrid title="Business challenges" items={service.challenges} muted />
      <PointGrid title="Capabilities" items={service.capabilities} />
      <PointGrid title="Business benefits" items={service.benefits} muted />
      {service.slug === "computer-vision" ? (
        <section className="bg-white py-16">
          <Container>
            <h2 className="text-3xl font-semibold text-navy">Computer vision solutions</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
              Each capability below opens a real page, from the full workplace-safety solution to shorter descriptions of related vision use cases.
            </p>
            <div className="mt-8">
              <VisionGrid />
            </div>
          </Container>
        </section>
      ) : null}
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Related solutions</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/solutions/${item.slug}`} className="rounded-xl border border-line p-5 hover:border-accent">
                <h3 className="text-lg font-semibold text-navy">{item.navLabel}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(service.title)}`} primaryLabel="Discuss this service" secondaryLabel="Request a Consultation" />
    </>
  );
}
