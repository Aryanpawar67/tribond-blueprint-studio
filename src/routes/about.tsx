import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, PageHeader } from "@/components/site/Page";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageMeta({
      title: "About | Tribond Innovations LLP",
      description: "About Tribond Innovations LLP, a limited liability partnership that designs and builds web products, mobile apps and internal software for businesses.",
      path: "/about",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "About" }]} eyebrow="About" title="An engineering studio that writes things down" lead={<p>{SITE.legalName} is a limited liability partnership. We take on a small number of projects at a time so the people you meet are the people who build.</p>} />
      <section className="container-site grid gap-12 border-t py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-step-2">What we believe</h2>
          <ul className="mt-6 space-y-5 text-muted-foreground">
            <li><strong className="text-foreground">Scope before code.</strong> A written agreement on what is being built saves both sides money.</li>
            <li><strong className="text-foreground">Show, don't report.</strong> Progress means a working version you can click through.</li>
            <li><strong className="text-foreground">You own it.</strong> Code, accounts and documentation are handed over at the end.</li>
          </ul>
          <p className="mt-8 text-muted-foreground">See <Link to="/services" className="link-draw text-primary">our services</Link> or <Link to="/process" className="link-draw text-primary">how an engagement runs</Link>.</p>
        </div>
        <aside aria-labelledby="identity" className="md:col-span-4 md:col-start-9">
          <h2 id="identity" className="text-lg font-semibold">Company details</h2>
          <dl className="mt-4 divide-y border-y text-sm">
            <div className="py-3"><dt className="text-muted-foreground">Legal name</dt><dd>{SITE.legalName}</dd></div>
            <div className="py-3"><dt className="text-muted-foreground">Entity type</dt><dd>Limited liability partnership (India)</dd></div>
            <div className="py-3"><dt className="text-muted-foreground">Registered office</dt><dd>{SITE.address || "To be confirmed"}</dd></div>
            <div className="py-3"><dt className="text-muted-foreground">Hours</dt><dd>{SITE.hours}</dd></div>
          </dl>
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
