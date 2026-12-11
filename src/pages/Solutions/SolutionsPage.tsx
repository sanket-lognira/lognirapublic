import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { VisionGrid } from "@/components/sections/VisionGrid";
import { site } from "@/config/site";
import { solutions } from "@/data/solutions";

export function SolutionsPage() {
  return (
    <>
      <Seo
        title={`Solutions | ${site.name}`}
        description="AI invoice processing, enterprise copilots, traffic management, PPE detection, tender analysis, network monitoring, predictive maintenance and business intelligence."
        path="/solutions"
      />
      <PageHero
        eyebrow="Solutions"
        title="Solutions for business buyers."
        description="Each solution page explains the business outcome, the capabilities and where it applies. They do not describe system architecture or a technology stack."
        crumbs={[{ label: "Home", to: "/" }, { label: "Solutions" }]}
        image="solutionTraffic"
        imageAlt="Aerial view of a highway interchange"
      />
      <section className="bg-mist py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <article key={solution.slug} className="surface-card surface-card-hover overflow-hidden rounded-xl">
              <SafeImage src={images[solution.image]} alt={solution.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6 sm:p-7">
                <h2 className="text-xl font-semibold text-navy sm:text-2xl">{solution.navLabel}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{solution.summary}</p>
                <Link to={`/solutions/${solution.slug}`} className="mt-5 inline-flex text-sm font-semibold text-accent">
                  View Solution
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <section className="bg-white py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Computer vision capabilities</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
            A closer look at vision use cases. PPE detection opens the full workplace-safety solution. The others open a dedicated page.
          </p>
          <div className="mt-10">
            <VisionGrid />
          </div>
        </Container>
      </section>
      <CtaBand primaryLabel="Request a Demo" primaryTo="/contact?topic=Solution%20demo" secondaryLabel="Contact Our Team" secondaryTo="/contact" />
    </>
  );
}
