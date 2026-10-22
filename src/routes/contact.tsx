import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, jsonLd } from "@/lib/seo";
import { PageHeader } from "@/components/site/Page";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageMeta({
      title: "Contact | Start a project with Tribond Innovations",
      description: "Contact Tribond Innovations LLP in Pune about your web, mobile app or product design project. Email tribondinnovations@gmail.com or send an inquiry online.",
      path: "/contact",
    }),
    scripts: [jsonLd({ "@type": "ContactPage", name: "Contact Tribond Innovations LLP", url: "/contact" }), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Contact" }]} eyebrow="Get in touch" title="Let’s talk about your project" lead="Share what you are planning, what you need help with and where you are in the process. We will get back to you to discuss a practical next step." />
      <section className="container-site grid gap-14 border-t py-16 md:grid-cols-12">
        <div className="md:col-span-7"><ContactForm /></div>
        <aside className="md:col-span-4 md:col-start-9">
          <h2 className="text-lg font-semibold">Other ways to reach us</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-muted-foreground">
            <p><strong className="text-foreground">{SITE.legalName}</strong></p>
            <p>Email: <a href={`mailto:${SITE.email}`} className="link-draw text-primary">{SITE.email}</a></p>
            <p>Phone: <a href={`tel:${SITE.phone.replaceAll(" ", "")}`} className="link-draw text-primary">{SITE.phone}</a></p>
            <p>Based in: {SITE.location}</p>
          </address>
        </aside>
      </section>
    </>
  );
}
