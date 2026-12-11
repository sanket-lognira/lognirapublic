import { images, type ImageKey } from "@/assets/images";
import { Breadcrumbs, type Crumb } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { SafeImage } from "@/components/common/SafeImage";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  image?: ImageKey;
  imageAlt?: string;
  background?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  image,
  imageAlt = "",
  background = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {background && image ? (
        <>
          <SafeImage
            src={images[image]}
            alt=""
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />
        </>
      ) : (
        <>
          <div className="bg-atmosphere absolute inset-0" />
          <div className="bg-grid absolute inset-0" />
        </>
      )}
      <Container className="relative py-20 sm:py-24">
        <Breadcrumbs items={crumbs} />
        <div className={background ? "max-w-3xl" : "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"}>
          <div>
            {eyebrow ? <p className="eyebrow mt-8 text-cyan">{eyebrow}</p> : <div className="mt-8" />}
            <h1 className="mt-4 text-balance text-4xl font-semibold text-white sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
          </div>
          {!background && image ? (
            <SafeImage
              src={images[image]}
              alt={imageAlt}
              priority
              className="aspect-[16/10] w-full rounded-xl object-cover shadow-[0_24px_60px_rgb(0_0_0_/_0.35)] ring-1 ring-white/15"
            />
          ) : null}
        </div>
      </Container>
    </section>
  );
}
