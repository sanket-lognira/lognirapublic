import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { projects } from "@/data/projects";

export function ProjectsPage() {
  return (
    <>
      <Seo
        title={`Projects | ${site.name}`}
        description="A portfolio of solution offerings Lognira designs, from invoice processing and copilots to safety, traffic and infrastructure monitoring."
        path="/projects"
      />
      <PageHero
        eyebrow="Projects"
        title="Solution offerings, not invented deployments."
        description="These pages describe the kinds of systems Lognira designs. They do not name customers or claim that a particular organization is already live."
        crumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        image="solutionCopilot"
        imageAlt="Team working through plans on a laptop"
      />
      <section className="bg-white py-16">
        <Container className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <SafeImage src={images[project.image]} alt={project.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <h2 className="text-xl font-semibold text-navy">{project.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                <Link to={`/projects/${project.slug}`} className="mt-4 inline-flex text-sm font-semibold text-accent">
                  View project
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
