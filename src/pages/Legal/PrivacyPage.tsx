import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";

export function PrivacyPage() {
  return (
    <>
      <Seo
        title={`Privacy Policy | ${site.name}`}
        description="How the Lognira IT Solutions website handles enquiry details. No analytics cookies are set by this site."
        path="/privacy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This notice explains what the website does with information you submit. It will be updated if the operating details of the business change."
        crumbs={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}
      />
      <article className="bg-white py-16">
        <Container className="max-w-3xl space-y-6 text-base leading-7 text-ink">
          <p>
            This policy describes the Lognira IT Solutions website. It is an informational notice for people who browse the site or send an enquiry. It does not invent a registered office, a company number or a data-protection registration.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Enquiry form</h2>
          <p>
            The contact form asks for your name, company, business email, phone number, country, the service you are interested in, an optional budget range and a description of your project. A consent checkbox is required. A hidden field is used to reduce automated spam. If that field is filled, the enquiry is rejected.
          </p>
          <p>
            If a delivery endpoint has been configured, the form sends those details to that endpoint so the team can respond. If no endpoint is configured, the form checks that your details are valid and then stops. In that mode the message is not emailed, not stored on a server, and not kept in this browser after you leave the success message.
          </p>
          <h2 className="text-2xl font-semibold text-navy">What we do not do</h2>
          <p>
            This website does not sell personal information. It does not run its own analytics cookies. It does not ask you to create an account. Fonts are served from the same website, so a separate font provider is not contacted when you load a page.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Hosting</h2>
          <p>
            The site is a static application. The hosting provider may keep ordinary technical logs, such as IP address and the page requested, as part of running the service. Those logs are controlled by the host’s own terms.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Contact</h2>
          <p>
            {site.email
              ? `Privacy questions can be sent to ${site.email}.`
              : "A dedicated privacy contact will be published here when an email address is configured. Until then, use the contact form and select the topic of your question."}
          </p>
        </Container>
      </article>
    </>
  );
}
