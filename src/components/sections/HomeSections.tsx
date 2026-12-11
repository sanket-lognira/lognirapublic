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

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-4.75rem)] overflow-hidden bg-navy text-white">
      <SafeImage
        src={images.heroGlobe}
        alt=""
        priority
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/40" />
      <div className="bg-grid absolute inset-0 opacity-40" />

      <Container className="relative flex min-h-[calc(100vh-4.75rem)] flex-col justify-center py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="font-display text-sm font-semibold tracking-[0.28em] text-cyan uppercase sm:text-base">
            Lognira
          </p>
          <p className="mt-4 max-w-2xl text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase sm:text-sm">
            {site.positioning}
          </p>
          <h1 className="mt-6 text-balance text-4xl font-semibold text-white sm:text-5xl lg:text-6xl xl:text-[4rem]">
            Building Intelligent Solutions for a Smarter Future.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200/95">
            We empower businesses with Artificial Intelligence, intelligent automation and next-generation software
            solutions that simplify operations, unlock insights and accelerate growth.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/solutions" variant="light">
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink to="/contact?topic=Project%20discussion" variant="secondary">
              Let's Discuss Your Project
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function IntroSection() {
  const points = [
    {
      title: "Innovation-Driven Development",
      icon: "spark" as const,
      text: "New technology is adopted when it improves a real business outcome.",
    },
    {
      title: "Intelligent Business Automation",
      icon: "workflow" as const,
      text: "Repeatable work moves forward, and exceptions stay with a person.",
    },
    {
      title: "Scalable Enterprise Solutions",
      icon: "code" as const,
      text: "Systems are shaped so more sites, users and volume do not force a rewrite.",
    },
  ];

  return (
    <section className="bg-surface-sheen py-24">
      <Container className="grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionHeading
          eyebrow="Who we are"
          title="Technology That Moves Your Business Forward."
          description="At Lognira, we combine technology expertise and innovative thinking to create digital solutions that deliver real business value. From AI-powered automation to enterprise software platforms, we help organizations modernize processes, improve efficiency and stay ahead in an evolving digital world."
        />
        <div className="grid gap-4">
          {points.map((point) => (
            <article
              key={point.title}
              className="flex gap-5 rounded-xl border border-line/80 bg-white/80 p-6 shadow-[0_1px_2px_rgb(15_23_42_/_0.03)] backdrop-blur-sm"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy text-cyan">
                <Icon name={point.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-navy">{point.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{point.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-mist py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            title="What we design and build"
            description="Nine practices, one standard: useful systems for operations, documents, decisions and infrastructure."
          />
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
          >
            All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
    <section className="bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Industries we serve"
          description="Solutions shaped for the operational realities of manufacturing, infrastructure, transport, care, finance, logistics, retail and enterprise IT."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    <section className="bg-mist py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Solutions"
            title="Featured AI solutions"
            description="Flagship offerings for documents, copilots, safety, traffic, infrastructure and decisions."
          />
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
          >
            View all solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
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
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="bg-atmosphere absolute inset-0" />
      <div className="bg-grid absolute inset-0 opacity-50" />
      <Container className="relative">
        <SectionHeading
          light
          eyebrow="Why Lognira"
          title="How we work with you"
          description="A delivery approach focused on the business result. We do not publish invented customer counts or performance claims."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyLognira.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition hover:border-cyan/30 hover:bg-white/8"
            >
              <div className="h-px w-10 bg-cyan/70" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TechSection() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Technology"
          title="Technology expertise"
          description="The platforms and practices we use to deliver the services on this site."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <article key={group.title} className="rounded-xl border border-line bg-mist/60 p-7">
              <h3 className="text-base font-semibold tracking-tight text-navy">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink/90 shadow-[0_1px_2px_rgb(15_23_42_/_0.03)]"
                  >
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
