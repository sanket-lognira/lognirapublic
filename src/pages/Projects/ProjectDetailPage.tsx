import { Link, useParams } from "react-router-dom";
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
      <section className="bg-white py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy">Overview</h2>
            <p className="mt-4 text-base leading-7 text-muted">{project.overview}</p>
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">What the offering covers</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {project.focus.map((item) => (
              <li key={item} className="rounded-xl border border-line bg-white px-5 py-4 text-sm font-medium text-ink">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-3xl font-semibold text-navy">Where it fits</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {project.sectors.map((sector) => (
              <li key={sector} className="rounded-md border border-line bg-white px-4 py-2 text-sm text-ink">
                {sector}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            The full solution description is on{" "}
            <Link className="font-semibold text-accent" to={`/solutions/${project.solutionSlug}`}>
              the solution page
            </Link>
            .
          </p>
        </Container>
      </section>
      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(project.title)}`} primaryLabel="Discuss this offering" />
    </>
  );
}
