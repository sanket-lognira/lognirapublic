import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { getProject } from "@/data/projects";
import { getSolution } from "@/data/solutions";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFoundPage />;

  const solution = getSolution(project.solutionSlug);
  const related = (solution?.related ?? [])
    .map((item) => getSolution(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <>
      <Seo title={`${project.seo.title} | ${site.name}`} description={project.seo.description} path={`/projects/${project.slug}`} />
      <PageHero
        eyebrow="Projects"
        title={project.title}
        description={project.summary}
        crumbs={[{ label: "Home", to: "/" }, { label: "Projects", to: "/projects" }, { label: project.title }]}
        image={project.image}
        imageAlt={project.imageAlt}
        background
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow text-accent">Overview</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">What this offering is for</h2>
              <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{project.overview}</p>
              <Link
                to={`/solutions/${project.solutionSlug}`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
              >
                View the full solution page <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line bg-mist shadow-[0_18px_40px_rgb(15_23_42_/_0.08)]">
              <SafeImage src={images[project.image]} alt={project.imageAlt} className="aspect-[16/10] w-full object-cover" />
              <div className="p-6 sm:p-8">
                <h3 className="text-sm font-bold tracking-[0.16em] text-navy uppercase">Where it fits</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.sectors.map((sector) => (
                    <li key={sector} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-ink">
                      {sector}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-7 text-muted">
                  This page describes an offering, not a named customer deployment.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-accent">Scope</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">What the offering covers</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {project.focus.map((item, index) => (
              <li key={item} className="surface-card flex gap-4 rounded-2xl px-5 py-5 sm:px-6">
                <span className="font-display text-2xl font-bold text-accent/80">{String(index + 1).padStart(2, "0")}</span>
                <span className="pt-1 text-sm font-semibold leading-7 text-ink sm:text-[15px]">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <p className="eyebrow text-accent">Explore more</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Related solution pages</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} to={`/solutions/${item.slug}`} className="surface-card surface-card-hover group overflow-hidden rounded-2xl">
                  <SafeImage
                    src={images[item.image]}
                    alt={item.imageAlt}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-navy">{item.navLabel}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{item.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(project.title)}`} primaryLabel="Discuss this offering" />
    </>
  );
}
