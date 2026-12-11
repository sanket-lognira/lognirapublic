import { InsightCard } from "@/components/cards/InsightCard";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Seo } from "@/components/common/Seo";
import { site } from "@/config/site";
import { articles } from "@/data/insights";

export function InsightsPage() {
  return (
    <>
      <Seo
        title={`Insights | ${site.name}`}
        description="Articles on AI agents, retrieval-augmented generation, invoice automation, industrial safety, maintenance, transportation, enterprise software and network monitoring."
        path="/insights"
      />
      <PageHero
        eyebrow="Insights"
        title="Notes for people evaluating AI and enterprise software."
        description="Practical explanations of the ideas behind our services. Dates are editorial sample dates and can be edited in the content files. Authors are listed without invented credentials."
        crumbs={[{ label: "Home", to: "/" }, { label: "Insights" }]}
        image="insightRag"
        imageAlt="AI illustration of knowledge and insight systems"
      />
      <section className="bg-white py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          {articles.map((article) => (
            <InsightCard key={article.slug} article={article} />
          ))}
        </Container>
      </section>
    </>
  );
}
