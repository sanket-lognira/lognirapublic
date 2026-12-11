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
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/55" />
        </>
      ) : (
        <div className="bg-grid absolute inset-0 opacity-70" />
      )}
      <Container className="relative py-16 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <div className={background ? "max-w-3xl" : "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]"}>
          <div>
            {eyebrow ? (
              <p className="mt-6 text-sm font-semibold tracking-[0.14em] text-cyan uppercase">{eyebrow}</p>
            ) : (
              <div className="mt-6" />
            )}
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
          </div>
          {!background && image ? (
            <SafeImage
              src={images[image]}
              alt={imageAlt}
              priority
              className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lg"
            />
          ) : null}
        </div>
      </Container>
    </section>
  );
}
