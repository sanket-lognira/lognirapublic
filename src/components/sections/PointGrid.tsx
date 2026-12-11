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
    <section className={muted ? "bg-mist py-20" : "bg-white py-20"}>
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{title}</h2>
        {intro ? <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{intro}</p> : null}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="surface-card rounded-xl p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function BenefitList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bg-white py-20">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{title}</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="rounded-xl border border-line bg-mist px-5 py-5 text-sm leading-7 text-ink">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
