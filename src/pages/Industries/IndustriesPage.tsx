import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { industries } from "@/data/industries";

export function IndustriesPage() {
  return (
    <>
      <Seo
        title={`Industries | ${site.name}`}
        description="AI and enterprise software for manufacturing, transportation, healthcare, banking, construction, logistics, retail and IT."
        path="/industries"
      />
      <PageHero
        eyebrow="Industries"
        title="Industry experience, described plainly."
        description="Each industry page covers the operational challenges we design for and the solutions that respond to them. There are no invented case studies on these pages."
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
        image="industryConstruction"
        imageAlt="AI illustration of construction technology overlays"
      />
      <section className="bg-white py-20">
        <Container className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              to={`/industries/${industry.slug}`}
              className="group overflow-hidden rounded-xl shadow-[0_16px_40px_rgb(15_23_42_/_0.12)] ring-1 ring-navy/10"
            >
              <div className="relative">
                <SafeImage
                  src={images[industry.image]}
                  alt={industry.imageAlt}
                  className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/10" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h2 className="text-lg font-semibold text-white">{industry.title}</h2>
                </div>
              </div>
            </Link>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
