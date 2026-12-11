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
    <section className="bg-navy-2">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
          <div className="min-w-0 max-w-2xl flex-1">
            <p className="eyebrow text-cyan">Next step</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">{description}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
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
