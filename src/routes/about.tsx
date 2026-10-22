import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import primaryLogo from "@/assets/tribond-primary.png.asset.json";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, PageHeader } from "@/components/site/Page";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageMeta({
      title: "About | Tribond Innovations LLP",
      description: "Meet Tribond Innovations LLP, an independent software development company based in Pune, Maharashtra, working directly with businesses on web, mobile and product design.",
      path: "/about",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "About" }]} eyebrow="About" title="A direct, thoughtful partner for digital work" lead={<p>{SITE.legalName} is an independent software development company based in {SITE.location}. We work closely with businesses to shape clear product plans and turn them into useful digital experiences.</p>} />
      <section className="container-site grid gap-12 border-t py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-step-2">What we believe</h2>
          <ul className="mt-6 space-y-5 text-muted-foreground">
            <li><strong className="text-foreground">Clarity before development.</strong> A shared scope makes deliverables, priorities and expectations easier to understand.</li>
            <li><strong className="text-foreground">Progress you can review.</strong> Regular working updates create space to discuss decisions and provide feedback.</li>
            <li><strong className="text-foreground">A considered handover.</strong> Agreed project files and documentation are provided so your team can move forward with confidence.</li>
          </ul>
          <p className="mt-8 text-muted-foreground">See <Link to="/services" className="link-draw text-primary">our services</Link> or <Link to="/process" className="link-draw text-primary">how an engagement runs</Link>.</p>
        </div>
        <aside aria-labelledby="identity" className="md:col-span-4 md:col-start-9">
          <img src={primaryLogo.url} alt="Tribond Innovations LLP. Ideas. Engineered into Impact." className="mb-8 h-auto w-full max-w-xs object-contain object-left" />
          <h2 id="identity" className="text-lg font-semibold">Company details</h2>
          <dl className="mt-4 divide-y border-y text-sm">
            <div className="py-3"><dt className="text-muted-foreground">Legal name</dt><dd>{SITE.legalName}</dd></div>
            <div className="py-3"><dt className="text-muted-foreground">Entity type</dt><dd>Limited liability partnership (India)</dd></div>
            <div className="py-3"><dt className="text-muted-foreground">Based in</dt><dd>{SITE.location}</dd></div>
          </dl>
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
