import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SERVICES, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd, jsonLd, orgRef } from "@/lib/seo";
import { CtaBand, Faq, LastUpdated, PageHeader } from "@/components/site/Page";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Service not found | Tribond" }, { name: "robots", content: "noindex" }] };
    const s = loaderData.service;
    const path = `/services/${params.slug}`;
    return {
      ...pageMeta({ title: `${s.name} | Tribond Innovations LLP`, description: s.definition.slice(0, 155).replace(/\s\S*$/, "") + ".", path, type: "article" }),
      scripts: [
        jsonLd({ "@type": "Service", name: s.name, description: s.definition, provider: orgRef, areaServed: "Worldwide", url: path }),
        breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path }]),
        faqLd(s.faqs),
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <article>
      <PageHeader crumbs={[{ name: "Services", to: "/services" }, { name: s.name }]} eyebrow="Service" title={s.name} lead={<p>{s.definition}</p>} />
      <section className="container-site grid gap-12 border-t py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="text-step-1">What the engagement includes</h2>
          <ul className="mt-5 divide-y border-y">
            {s.includes.map((x) => <li key={x} className="py-3">{x}</li>)}
          </ul>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="text-step-1">Who it suits</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-muted-foreground">
            {s.forWho.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="mt-8 text-muted-foreground">
            Curious how the work runs week to week? Read <Link to="/process" className="link-draw text-primary">our engagement process</Link>.
          </p>
        </div>
      </section>
      <Faq items={s.faqs} />
      <section className="container-site border-t py-12">
        <h2 className="text-lg font-semibold">Related services</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          {others.map((o) => <li key={o.slug}><Link to="/services/$slug" params={{ slug: o.slug }} className="link-draw text-primary">{o.name}</Link></li>)}
        </ul>
        <div className="mt-8"><LastUpdated date={SITE.updated} /></div>
      </section>
      <CtaBand />
    </article>
  );
}
