import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";

export function TermsPage() {
  return (
    <>
      <Seo
        title={`Terms & Conditions | ${site.name}`}
        description="Terms for using the Lognira IT Solutions website. Solution pages are informational and do not form a contract."
        path="/terms"
      />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These terms cover use of this website. They are not a statement of a registered legal entity beyond the name used on the site."
        crumbs={[{ label: "Home", to: "/" }, { label: "Terms & Conditions" }]}
      />
      <article className="bg-white py-16">
        <Container className="max-w-3xl space-y-6 text-base leading-7 text-ink">
          <p>
            By using this website you agree to these terms. They govern browsing and enquiries. They do not, by themselves, create a contract for software, a quotation or a commitment to deliver a system.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Information on the site</h2>
          <p>
            Service, industry, solution and project pages describe offerings. Dashboards, charts and sample figures are illustrations. They are not live operational data, not customer results and not a promise of a particular accuracy or saving. Where a business fact such as an address or a founding year is unknown, it is left unpublished rather than invented.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Enquiries</h2>
          <p>
            Sending the contact form does not create a client relationship. If a delivery endpoint is configured, your message is submitted to it. If it is not, the form only confirms that the fields are valid and does not transmit them. Any future work would be agreed separately.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Intellectual property</h2>
          <p>
            The design, text and structure of this website are owned by Lognira IT Solutions unless a credit says otherwise. Photographs are used under the licences of their sources, including Unsplash and Pexels. You may not copy the site and present it as your own.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Acceptable use</h2>
          <p>
            Do not attempt to misuse the enquiry form, probe the site for vulnerabilities, or interfere with its availability. The site is provided as a static information service and may be updated or withdrawn.
          </p>
          <h2 className="text-2xl font-semibold text-navy">Liability and governing terms</h2>
          <p>
            The website is provided without a warranty that it will be uninterrupted or error-free. To the extent permitted by applicable law, Lognira IT Solutions is not liable for decisions made solely from illustrative content on these pages. A governing jurisdiction and registered office will be stated here when those details are confirmed. Until then, these terms should be read as website terms only.
          </p>
          <p>Questions about these terms can be sent through the contact form{site.email ? ` or to ${site.email}` : ""}.</p>
        </Container>
      </article>
    </>
  );
}
