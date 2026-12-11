import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { Icon } from "@/components/common/Icon";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { services } from "@/data/services";

export function ServicesPage() {
  return (
    <>
      <Seo
        title={`Services | ${site.name}`}
        description="AI and machine learning, document intelligence, computer vision, custom software, cloud engineering and API development from Lognira IT Solutions."
        path="/services"
      />
      <PageHero
        eyebrow="Services"
        title="Services for intelligent operations."
        description="From applied AI and document processing to enterprise software and cloud delivery, each practice is described in the language of the business problem it solves."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        image="serviceAi"
        imageAlt="Circuit board representing applied technology services"
      />
      <section className="bg-mist py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} className="surface-card surface-card-hover overflow-hidden rounded-xl">
              <SafeImage src={images[service.image]} alt={service.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-mist text-accent ring-1 ring-line">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-semibold text-navy">{service.title}</h2>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{service.summary}</p>
                <Link to={`/services/${service.slug}`} className="mt-5 inline-flex text-sm font-semibold text-accent">
                  Learn More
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
