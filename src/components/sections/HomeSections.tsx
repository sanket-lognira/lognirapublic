import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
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
import { whyLognira } from "@/data/technologies";

const pillars = [
  "AI Solutions",
  "Intelligent Automation",
  "Enterprise Software",
  "Cloud Engineering",
  "Digital Transformation",
];

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-navy text-white">
      <SafeImage
        src={images.heroGlobe}
        alt=""
        priority
        className="absolute inset-0 h-full w-full scale-105 object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(11,18,32,0.96)_0%,rgba(11,18,32,0.88)_42%,rgba(11,18,32,0.55)_68%,rgba(11,18,32,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,18,32,0.92)_0%,rgba(11,18,32,0.35)_38%,rgba(11,18,32,0.45)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/50 to-transparent" />

      <Container className="relative flex min-h-screen flex-col justify-center pb-24 pt-32 lg:pb-28 lg:pt-36">
        <motion.div
          className="max-w-4xl"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Lognira
          </p>
          <p className="mt-3 text-sm font-semibold tracking-[0.28em] text-cyan uppercase">IT Solutions</p>

          <div className="mt-8 h-px w-16 bg-gradient-to-r from-cyan to-accent" aria-hidden="true" />

          <h1 className="mt-8 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Building Intelligent Solutions for a Smarter Future.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            We empower businesses with Artificial Intelligence, intelligent automation and next-generation software
            solutions that simplify operations, unlock insights and accelerate growth.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/solutions" variant="light">
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink to="/contact?topic=Project%20discussion" variant="secondary">
              Let's Discuss Your Project
            </ButtonLink>
          </div>

          <ul className="mt-12 grid max-w-4xl grid-cols-2 gap-3 border-t border-white/10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            {pillars.map((item) => (
              <li
                key={item}
                className="border border-white/10 bg-white/5 px-3 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-slate-200 uppercase"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="sr-only">{site.positioning}</p>
        </motion.div>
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
    <section className="relative bg-white py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-mist to-transparent" />
      <Container className="relative grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <SectionHeading
          eyebrow="Who we are"
          title="Technology That Moves Your Business Forward."
          description="At Lognira, we combine technology expertise and innovative thinking to create digital solutions that deliver real business value. From AI-powered automation to enterprise software platforms, we help organizations modernize processes, improve efficiency and stay ahead in an evolving digital world."
        />
        <div className="grid gap-5">
          {points.map((point) => (
            <article key={point.title} className="flex gap-5 border-l-2 border-accent/80 bg-mist/70 py-5 pl-5 pr-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy text-cyan">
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
            description="Flagship offerings for documents, copilots, safety, infrastructure and decisions."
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
