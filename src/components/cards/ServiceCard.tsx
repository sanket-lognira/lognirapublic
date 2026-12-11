import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { Icon } from "@/components/common/Icon";
import { SafeImage } from "@/components/common/SafeImage";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <SafeImage src={images[service.image]} alt={service.imageAlt} className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-accent">
            <Icon name={service.icon} className="h-5 w-5" />
          </span>
          <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">{service.summary}</p>
        <ul className="mt-4 space-y-1 text-sm text-ink">
          {service.highlights.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
        <Link to={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
          Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
