import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, jsonLd } from "@/lib/seo";
import { PageHeader } from "@/components/site/Page";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageMeta({
      title: "Contact | Start a project with Tribond Innovations",
      description: "Tell Tribond Innovations LLP about your web, mobile or design project. We reply with questions about scope and goals, then propose a written plan and price.",
      path: "/contact",
    }),
    scripts: [jsonLd({ "@type": "ContactPage", name: "Contact Tribond Innovations LLP", url: "/contact" }), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Contact" }]} eyebrow="Contact" title="Tell us what you are building" lead="A few sentences is enough. We read every message and reply with questions, not a sales pitch." />
      <section className="container-site grid gap-14 border-t py-16 md:grid-cols-12">
        <div className="md:col-span-7"><ContactForm /></div>
        <aside className="md:col-span-4 md:col-start-9">
          <h2 className="text-lg font-semibold">Other ways to reach us</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-muted-foreground">
            <p><strong className="text-foreground">{SITE.legalName}</strong></p>
            <p>Email: {SITE.email ? <a href={`mailto:${SITE.email}`} className="link-draw text-primary">{SITE.email}</a> : "to be confirmed"}</p>
            <p>Phone: {SITE.phone || "to be confirmed"}</p>
            <p>Hours: {SITE.hours}</p>
          </address>
        </aside>
      </section>
    </>
  );
}
