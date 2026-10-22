import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, PageHeader } from "@/components/site/Page";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageMeta({
      title: "Services | Tribond Innovations LLP",
      description: "Explore web development, mobile app development and product design from Tribond Innovations LLP, an independent software company in Pune, Maharashtra.",
      path: "/services",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Services" }]} eyebrow="Services" title="Digital products, planned and built with care" lead="From a new website or mobile app to a clearer product experience, we shape the work around your goals, users and delivery needs." />
      <section className="container-site pb-24">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} className="grid gap-6 border-t py-12 md:grid-cols-12">
            <span className="font-display text-sm text-muted-foreground md:col-span-1">0{i + 1}</span>
            <h2 className="text-step-2 md:col-span-4">{s.name}</h2>
            <div className="md:col-span-7">
              <p className="measure text-muted-foreground">{s.definition}</p>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="link-draw mt-4 inline-block font-semibold text-primary">More about {s.name.toLowerCase()}</Link>
            </div>
          </Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
