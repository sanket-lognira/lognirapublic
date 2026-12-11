import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { CtaBand } from "@/components/common/CtaBand";
import { Icon } from "@/components/common/Icon";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = getIndustry(slug);
  if (!industry) return <NotFoundPage />;

  const related = industry.relatedSolutions
    .map((item) => getSolution(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const gallery = industry.gallery;
  const featured = gallery[0] ?? { src: industry.image, alt: industry.imageAlt };
  const supporting = gallery.slice(1, 4);

  return (
    <>
      <Seo
        title={`${industry.seo.title} | ${site.name}`}
        description={industry.seo.description}
        path={`/industries/${industry.slug}`}
      />
      <PageHero
        eyebrow="Industries"
        title={industry.title}
        description={industry.summary}
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries", to: "/industries" }, { label: industry.navLabel }]}
        image={industry.image}
        imageAlt={industry.imageAlt}
        background
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow text-accent">About this industry</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">How Lognira IT works in this sector</h2>
              <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{industry.description}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <SafeImage
                src={images[featured.src]}
                alt={featured.alt}
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-[0_20px_50px_rgb(15_23_42_/_0.12)] sm:row-span-2 sm:aspect-auto sm:h-full"
              />
              {supporting.slice(0, 2).map((item) => (
                <SafeImage
                  key={item.src}
                  src={images[item.src]}
                  alt={item.alt}
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-accent">Challenges</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Industry challenges</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {industry.challenges.map((item) => (
              <article key={item.title} className="surface-card rounded-2xl p-6 sm:p-7">
                <div className="h-px w-10 bg-accent" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-accent">Solutions</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our solutions</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {industry.solutions.map((item, index) => {
              const visual = gallery[index % gallery.length] ?? featured;
              return (
                <article key={item.title} className="surface-card surface-card-hover overflow-hidden rounded-2xl">
                  <SafeImage src={images[visual.src]} alt={visual.alt} className="aspect-[16/10] w-full object-cover" />
                  <div className="p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-mist text-accent ring-1 ring-line">
                      <Icon name={industry.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <div className="bg-atmosphere absolute inset-0 opacity-80" />
        <Container className="relative">
          <p className="eyebrow text-cyan">Benefits</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Business benefits</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {industry.benefits.map((benefit) => (
              <li key={benefit} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-sm leading-7 text-slate-200 sm:text-[15px]">
                {benefit}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-accent">Related</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Related solutions</h2>
            </div>
            <Link to="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
              All solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/solutions/${item.slug}`}
                className="surface-card surface-card-hover group overflow-hidden rounded-2xl"
              >
                <SafeImage
                  src={images[item.image]}
                  alt={item.imageAlt}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-navy">{item.navLabel}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    View solution <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand primaryTo={`/contact?topic=${encodeURIComponent(industry.title)}`} primaryLabel="Talk about this industry" />
    </>
  );
}
