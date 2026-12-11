import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";

export function NotFoundPage() {
  return (
    <>
      <Seo
        title={`Page not found | ${site.name}`}
        description="The page you requested is not part of the Lognira IT Solutions website."
        path="/404"
      />
      <section className="bg-mist">
        <Container className="py-24">
          <p className="text-sm font-semibold tracking-[0.14em] text-cyan uppercase">404</p>
          <h1 className="mt-3 text-4xl font-semibold text-navy">This page is not available.</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            The address may be mistyped, or the page may have moved. You can return home or contact the team about what you were looking for.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/">Back to home</ButtonLink>
            <ButtonLink to="/contact" variant="navy">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
