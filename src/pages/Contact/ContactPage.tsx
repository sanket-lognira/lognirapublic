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
        description="Tell Lognira IT Solutions about your business challenge. The enquiry form validates your details and sends them only when a delivery endpoint is configured."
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
              alt="AI illustration of a modern technology office interior"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="mt-6 space-y-3 text-sm leading-6 text-muted">
              <p>Use the form to describe the problem, the service you are considering and any constraints that matter.</p>
              {site.email ? <p>Email: {site.email}</p> : null}
              {site.phone ? <p>Phone: {site.phone}</p> : null}
              {site.address ? <p>{site.address}</p> : null}
              {!site.email && !site.phone && !site.address ? (
                <p>Published phone, email and address will appear here when they are added to the site configuration. They are intentionally blank until then.</p>
              ) : null}
            </div>
          </div>
          <ContactForm topic={topic} />
        </Container>
      </section>
    </>
  );
}
