import { Container } from "@/components/common/Container";
import type { Point } from "@/lib/types";

export function PointGrid({
  title,
  intro,
  items,
  muted = false,
}: {
  title: string;
  intro?: string;
  items: Point[];
  muted?: boolean;
}) {
  return (
    <section className={muted ? "bg-mist py-16" : "bg-white py-16"}>
      <Container>
        <h2 className="text-3xl font-semibold text-navy">{title}</h2>
        {intro ? <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{intro}</p> : null}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function BenefitList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bg-white py-16">
      <Container>
        <h2 className="text-3xl font-semibold text-navy">{title}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="rounded-2xl border border-slate-200 bg-mist px-5 py-4 text-sm leading-6 text-ink">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
