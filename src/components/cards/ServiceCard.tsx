import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Icon } from "@/components/common/Icon";
import { SafeImage } from "@/components/common/SafeImage";
import { TiltCard } from "@/components/common/TiltCard";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <TiltCard
      as="article"
      className="surface-card h-full overflow-hidden rounded-2xl"
      contentClassName="flex h-full flex-col"
      intensity={9}
    >
      <div className="relative overflow-hidden">
        <SafeImage
          src={images[service.image]}
          alt={service.imageAlt}
          className="aspect-[16/10] w-full object-cover transition duration-700 group-hover/tilt:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-accent shadow-[0_8px_18px_rgb(37_99_235_/_0.15)] ring-1 ring-line">
            <Icon name={service.icon} className="h-5 w-5" />
          </span>
          <h3 className="pt-1 text-lg font-bold text-navy">{service.title}</h3>
        </div>
        <p className="mt-4 text-sm leading-7 text-muted">{service.summary}</p>
        <ul className="mt-5 space-y-2 text-sm text-ink/90">
          {service.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_3px_rgb(37_99_235_/_0.12)]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <Link
          to={`/services/${service.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
        >
          Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </TiltCard>
  );
}
