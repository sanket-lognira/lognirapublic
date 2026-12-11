import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { getProject } from "@/data/projects";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFoundPage />;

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
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow text-accent">Overview</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">What this offering is for</h2>
              <p className="mt-5 text-base leading-8 text-muted">{project.overview}</p>
              <Link
                to={`/solutions/${project.solutionSlug}`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
              >
                View the full solution page <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl border border-line bg-mist p-6 sm:p-8">
              <h3 className="text-sm font-semibold tracking-[0.14em] text-navy uppercase">Where it fits</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.sectors.map((sector) => (
                  <li key={sector} className="rounded-md border border-line bg-white px-3 py-2 text-sm text-ink">
                    {sector}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-7 text-muted">
                This page describes an offering, not a named customer deployment.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-accent">Scope</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">What the offering covers</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {project.focus.map((item) => (
              <li key={item} className="surface-card rounded-xl px-5 py-5 text-sm font-medium leading-7 text-ink sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(project.title)}`} primaryLabel="Discuss this offering" />
    </>
  );
}
