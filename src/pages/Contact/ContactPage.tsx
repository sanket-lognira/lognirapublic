import { images } from "@/assets/images";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { SafeImage } from "@/components/common/SafeImage";
import { Seo } from "@/components/common/Seo";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/config/site";
import { useInquiryTopic } from "@/hooks/useInquiryTopic";

export function ContactPage() {
  const topic = useInquiryTopic();

  return (
    <>
      <Seo
        title={`Contact Us | ${site.name}`}
        description="Tell Lognira IT about your business challenge. The enquiry form validates your details and sends them only when a delivery endpoint is configured."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Let's Build Something Intelligent Together."
        description="Tell us about your business challenges and technology requirements. Our team will help you explore the right solution."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SafeImage
              src={images.contactOffice}
              alt="A modern technology office interior"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="mt-6 space-y-4 text-sm leading-6 text-muted">
              <p>Use the form to describe the problem, the service you are considering and any constraints that matter.</p>
              <div className="rounded-2xl border border-line bg-mist/70 p-5">
                <h2 className="text-base font-bold text-navy">Contact Info</h2>
                <ul className="mt-3 space-y-2 text-ink">
                  {site.address ? <li>{site.address}</li> : null}
                  {site.phone ? (
                    <li>
                      <a className="font-semibold text-accent hover:underline" href={`tel:${site.phone.replace(/\s+/g, "")}`}>
                        {site.phone}
                      </a>
                    </li>
                  ) : null}
                  {site.email ? (
                    <li>
                      <a className="font-semibold text-accent hover:underline" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            </div>
          </div>
          <ContactForm topic={topic} />
        </Container>
      </section>
    </>
  );
}
