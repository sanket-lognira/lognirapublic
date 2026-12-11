import { Link, useParams } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { AssetManagementShowcase } from "@/components/sections/AssetManagementShowcase";
import { PpeDashboard, PpeExtraCards } from "@/components/sections/PpeDashboard";
import { PointGrid } from "@/components/sections/PointGrid";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { site } from "@/config/site";
import { getSolution } from "@/data/solutions";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = getSolution(slug);
  if (!solution) return <NotFoundPage />;

  const related = solution.related
    .map((item) => getSolution(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const demoTopic = encodeURIComponent(solution.title);

  return (
    <>
      <Seo
        title={`${solution.seo.title} | ${site.name}`}
        description={solution.seo.description}
        path={`/solutions/${solution.slug}`}
      />
      <PageHero
        eyebrow="Solutions"
        title={solution.title}
        description={solution.description}
        crumbs={[{ label: "Home", to: "/" }, { label: "Solutions", to: "/solutions" }, { label: solution.navLabel }]}
        image={solution.image}
        imageAlt={solution.imageAlt}
        background
      />
      <section className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy">Overview</h2>
            <p className="mt-4 text-base leading-7 text-muted">{solution.overview}</p>
          </div>
        </Container>
      </section>
      <PointGrid title="Key capabilities" items={solution.capabilities} muted />
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">
            {solution.showcase === "ppe"
              ? "Safety monitoring demonstration"
              : solution.showcase === "assets"
                ? "Asset management workspace"
                : "Product view"}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            {solution.showcase === "ppe"
              ? "A sample operations panel showing how camera checks, alerts and weekly trends can appear for a worksite supervisor."
              : solution.showcase === "assets"
                ? "A sample operations workspace covering registry, maintenance, inventory and GIS-style metrics for field assets."
                : "A detailed sample workspace for this offering — including extracted fields, checks and review steps — so you can see how the product is meant to be used."}
          </p>
          <div className="mt-8">
            {solution.showcase === "ppe" ? (
              <PpeDashboard />
            ) : solution.showcase === "assets" ? (
              <AssetManagementShowcase />
            ) : (
              <ProductShowcase kind={solution.showcase} />
            )}
          </div>
        </Container>
      </section>
      {solution.showcase === "ppe" ? (
        <section className="bg-mist py-16">
          <Container>
            <h2 className="text-3xl font-semibold text-navy">Detection coverage</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
              The same safety offering can watch for protective equipment and for events that need a fast human look.
            </p>
            <div className="mt-8">
              <PpeExtraCards />
            </div>
          </Container>
        </section>
      ) : null}
      <PointGrid
        title="Business benefits"
        items={solution.benefits}
        muted={solution.showcase !== "ppe" && solution.showcase !== "assets"}
      />
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Industry applications</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {solution.applications.map((item) => (
              <li key={item} className="rounded-md border border-line bg-mist px-4 py-2 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Related solutions</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/solutions/${item.slug}`} className="surface-card rounded-xl p-5">
                <h3 className="text-lg font-semibold text-navy">{item.navLabel}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand
        title={
          solution.showcase === "ppe"
            ? "See PPE monitoring on your site."
            : solution.showcase === "assets"
              ? "See asset management for your estate."
              : "Request a demo"
        }
        description="Tell us about the operation you want to improve. We will help you explore whether this solution is the right fit."
        primaryTo={`/contact?topic=${demoTopic}`}
        primaryLabel="Request a Demo"
        secondaryTo="/contact"
        secondaryLabel="Contact Our Team"
      />
    </>
  );
}
