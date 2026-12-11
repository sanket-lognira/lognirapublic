import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { projects } from "@/data/projects";

export function ProjectsPage() {
  const [featured, ...rest] = projects;

  return (
    <>
      <Seo
        title={`Projects | ${site.name}`}
        description="A portfolio of solution offerings Lognira IT designs, from invoice processing and copilots to safety and infrastructure monitoring."
        path="/projects"
      />
      <PageHero
        eyebrow="Projects"
        title="Solution offerings, not invented deployments."
        description="These pages describe the kinds of systems Lognira IT designs. They do not name customers or claim that a particular organization is already live."
        crumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        image="solutionCopilot"
        imageAlt="Team collaborating around a laptop in a modern office"
      />

      <section className="bg-mist py-16 sm:py-20">
        <Container>
          {featured ? (
            <Link
              to={`/projects/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl bg-navy text-white shadow-[0_24px_60px_rgb(15_23_42_/_0.18)] lg:grid-cols-[1.15fr_0.85fr]"
            >
              <SafeImage
                src={images[featured.image]}
                alt={featured.imageAlt}
                className="aspect-[16/10] h-full w-full object-cover transition duration-700 group-hover:scale-[1.02] lg:aspect-auto lg:min-h-[28rem]"
              />
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <p className="text-xs font-bold tracking-[0.18em] text-cyan uppercase">Featured offering</p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">{featured.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {featured.sectors.map((sector) => (
                    <li key={sector} className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-200">
                      {sector}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  View project <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ) : null}

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project) => (
              <article key={project.slug} className="surface-card surface-card-hover overflow-hidden rounded-2xl">
                <Link to={`/projects/${project.slug}`} className="group block">
                  <div className="relative overflow-hidden">
                    <SafeImage
                      src={images[project.image]}
                      alt={project.imageAlt}
                      className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
                  </div>
                  <div className="p-6 sm:p-7">
                    <ul className="flex flex-wrap gap-2">
                      {project.sectors.slice(0, 2).map((sector) => (
                        <li key={sector} className="rounded-md bg-mist px-2.5 py-1 text-[11px] font-bold tracking-wide text-muted uppercase">
                          {sector}
                        </li>
                      ))}
                    </ul>
                    <h2 className="mt-4 text-xl font-bold text-navy">{project.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      View project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
