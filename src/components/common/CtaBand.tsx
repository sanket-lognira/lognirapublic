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
    <section className="bg-navy">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-navy-2 px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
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
