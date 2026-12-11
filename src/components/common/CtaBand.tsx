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
    <section className="relative overflow-hidden bg-navy">
      <div className="bg-atmosphere absolute inset-0 opacity-90" />
      <div className="bg-grid absolute inset-0" />
      <Container className="relative py-20 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-cyan">Next step</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold text-white sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={primaryTo} variant="light">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink to={secondaryTo} variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
