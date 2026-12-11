import { Link, useParams } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { Icon } from "@/components/common/Icon";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { PointGrid } from "@/components/sections/PointGrid";
import { site } from "@/config/site";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = getIndustry(slug);
  if (!industry) return <NotFoundPage />;

  const related = industry.relatedSolutions
    .map((item) => getSolution(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Seo
        title={`${industry.seo.title} | ${site.name}`}
        description={industry.seo.description}
        path={`/industries/${industry.slug}`}
        image={undefined}
      />
      <PageHero
        eyebrow="Industries"
        title={industry.title}
        description={industry.summary}
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries", to: "/industries" }, { label: industry.navLabel }]}
        image={industry.image}
        imageAlt={industry.imageAlt}
        background
      />
      <section className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy">About this industry</h2>
            <p className="mt-4 text-base leading-7 text-muted">{industry.description}</p>
          </div>
        </Container>
      </section>
      <PointGrid title="Industry challenges" items={industry.challenges} muted />
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Our solutions</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {industry.solutions.map((item) => (
              <article key={item.title} className="surface-card rounded-xl p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-mist text-accent ring-1 ring-line">
                  <Icon name={industry.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Business benefits</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {industry.benefits.map((benefit) => (
              <li key={benefit} className="rounded-xl border border-line bg-white px-5 py-4 text-sm leading-7 text-ink">
                {benefit}
              </li>
            ))}
          </ul>
        </Container>
      </section>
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
      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(industry.title)}`} primaryLabel="Talk about this industry" />
    </>
  );
}
