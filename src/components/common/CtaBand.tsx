import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";

type CtaBandProps = {
  title?: string;
  description?: string;
  primaryTo?: string;
  primaryLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  title = "Ready to Transform Your Business?",
  description = "Let's explore how AI, automation and modern software solutions can help your organization achieve more.",
  primaryTo = "/contact",
  primaryLabel = "Contact Our Team",
  secondaryTo = "/contact?topic=Consultation",
  secondaryLabel = "Request a Consultation",
}: CtaBandProps) {
  return (
    <section className="bg-mist">
      <Container className="py-10 sm:py-12">
        <div className="relative w-full overflow-hidden rounded-3xl bg-navy px-6 py-8 shadow-[0_28px_60px_rgb(15_23_42_/_0.28)] sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-cyan/20 blur-3xl" />
          <div className="relative">
            <p className="eyebrow text-cyan">Next step</p>
            <h2 className="mt-3 max-w-3xl text-balance text-3xl font-bold text-white sm:text-[2.5rem] sm:leading-tight">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">{description}</p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to={primaryTo} variant="light">
                {primaryLabel}
              </ButtonLink>
              <ButtonLink to={secondaryTo} variant="secondary">
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
