import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { values } from "@/data/technologies";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <>
      <Seo
        title={`About Us | ${site.name}`}
        description="Lognira IT Solutions designs intelligent, reliable technology for organizations adopting AI and digital transformation."
        path="/about"
      />
      <PageHero
        eyebrow="About us"
        title="A technology partner for practical AI and enterprise software."
        description={site.description}
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        image="aboutTeam"
        imageAlt="Professionals collaborating in a meeting room"
      />
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-navy">Who we are</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Lognira IT Solutions works with organizations that need artificial intelligence, automation, enterprise software and cloud engineering to be useful in daily operations. We design systems around a business problem, a person who owns the outcome, and a definition of what “done” looks like.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              {site.secondaryTagline} Our work covers generative AI, AI agents, document intelligence, computer vision, predictive analytics, custom software and enterprise applications for manufacturing, infrastructure, transport, healthcare, finance, logistics, retail and IT teams.
            </p>
          </div>
          <SafeImage
            src={images.aboutApproach}
            alt="Leadership team in discussion around a meeting table"
            className="aspect-[16/10] w-full rounded-2xl object-cover"
          />
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-navy">Our mission</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              To empower businesses with intelligent, reliable and scalable technology solutions that simplify complex challenges and create meaningful business impact.
            </p>
          </article>
          <article className="rounded-2xl bg-navy p-8 text-white">
            <h2 className="text-2xl font-semibold">Our vision</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              To become a trusted technology partner for organizations embracing Artificial Intelligence and digital transformation.
            </p>
          </article>
        </Container>
      </section>
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-navy">Our values</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-navy">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-navy">Our approach</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              We begin with the workflow: who does the work, what a good result is, and which exceptions must stay with a person. From there we design the software, the model and the operational view together, so a pilot can become something a team will actually run.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              We do not publish a founding year, a headcount or a client list on this site. Those facts will be added only when they are confirmed and appropriate to share.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-navy">Our expertise</h2>
            <ul className="mt-4 grid gap-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="text-sm font-semibold text-accent">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
