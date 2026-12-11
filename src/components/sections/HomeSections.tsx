import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Icon } from "@/components/common/Icon";
import { Reveal } from "@/components/common/Reveal";
import { SafeImage } from "@/components/common/SafeImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { site } from "@/config/site";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { technologyGroups, whyLognira } from "@/data/technologies";

const heroPoints = ["Generative AI", "Document Intelligence", "Computer Vision", "Cloud Engineering"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="bg-grid absolute inset-0" />
      <Container className="relative grid items-center gap-12 py-16 lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-cyan uppercase">{site.positioning}</p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Building Intelligent Solutions for a Smarter Future.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            We empower businesses with Artificial Intelligence, intelligent automation and next-generation software
            solutions that simplify operations, unlock insights and accelerate growth.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/solutions" variant="light">
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink to="/contact?topic=Project%20discussion" variant="secondary">
              Let's Discuss Your Project
            </ButtonLink>
          </div>
        </div>
        <div className="relative">
          <SafeImage
            src={images.heroGlobe}
            alt="Earth at night, suggesting a connected global business landscape"
            priority
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
          />
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {heroPoints.map((point) => (
              <li key={point} className="rounded-xl border border-white/10 bg-navy-2/90 px-4 py-3 text-sm font-medium text-white">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function IntroSection() {
  const points = [
    { title: "Innovation-Driven Development", icon: "spark" as const, text: "New technology is adopted when it improves a real business outcome." },
    { title: "Intelligent Business Automation", icon: "workflow" as const, text: "Repeatable work moves forward, and exceptions stay with a person." },
    { title: "Scalable Enterprise Solutions", icon: "code" as const, text: "Systems are shaped so more sites, users and volume do not force a rewrite." },
  ];

  return (
    <section className="bg-white py-20">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Who we are"
          title="Technology That Moves Your Business Forward."
          description="At Lognira, we combine technology expertise and innovative thinking to create digital solutions that deliver real business value. From AI-powered automation to enterprise software platforms, we help organizations modernize processes, improve efficiency and stay ahead in an evolving digital world."
        />
        <div className="grid gap-4">
          {points.map((point) => (
            <article key={point.title} className="rounded-2xl border border-slate-200 bg-mist p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-accent">
                <Icon name={point.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-mist py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            title="What we design and build"
            description="Nine practices, one standard: useful systems for operations, documents, decisions and infrastructure."
          />
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.2)}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Industries we serve"
          description="Solutions shaped for the operational realities of manufacturing, infrastructure, transport, care, finance, logistics, retail and enterprise IT."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section className="bg-mist py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Solutions"
            title="Featured AI solutions"
            description="Flagship offerings for documents, copilots, safety, traffic, infrastructure and decisions."
          />
          <Link to="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            View all solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Why Lognira"
          title="How we work with you"
          description="A delivery approach focused on the business result. We do not publish invented customer counts or performance claims."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyLognira.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TechSection() {
  return (
    <section className="bg-mist py-20">
      <Container>
        <SectionHeading
          eyebrow="Technology"
          title="Technology expertise"
          description="The platforms and practices we use to deliver the services on this site."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-navy">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
