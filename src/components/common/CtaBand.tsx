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
        <div className="w-full rounded-2xl bg-navy px-6 py-8 sm:px-10 sm:py-10">
          <p className="eyebrow text-cyan">Next step</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-semibold text-white sm:text-[2.5rem] sm:leading-tight">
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
      </Container>
    </section>
  );
}
