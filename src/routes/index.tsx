import { createFileRoute, Link } from "@tanstack/react-router";
import { m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PROCESS, SERVICES, SITE, GENERAL_FAQS } from "@/lib/site";
import { pageMeta, jsonLd, faqLd } from "@/lib/seo";
import { Reveal, EASE_ENTER } from "@/components/site/Reveal";
import { CtaBand, Faq } from "@/components/site/Page";
import { Testimonials } from "@/components/site/ProofSlot";

export const Route = createFileRoute("/")({
  head: () => {
    const h = pageMeta({
      title: "Tribond Innovations LLP | Software Development in Pune",
      description: "An independent software development company in Pune, Maharashtra, building web products, mobile apps and digital experiences through direct, well-scoped collaboration.",
      path: "/",
    });
    return { ...h, scripts: [jsonLd({ "@type": "WebPage", name: "Tribond Innovations LLP", url: "/" }), faqLd(GENERAL_FAQS)] };
  },
  component: Index,
});

function Index() {
  const t = (d: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE_ENTER, delay: d } });
  return (
    <>
      <section className="container-site pt-16 pb-20 md:pt-28 md:pb-28">
        <m.p className="eyebrow" {...t(0)}>{SITE.legalName}</m.p>
        <m.h1 className="mt-5 max-w-[14ch] text-step-4" {...t(0.06)}>
          Ideas. Engineered into <span className="bg-brand-gradient bg-clip-text text-transparent">Impact.</span>
        </m.h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <m.p className="measure text-step-1 leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6" {...t(0.12)}>
            From early product decisions to launch, work directly with your development partner. Agree on a clear scope, review progress as the product takes shape, and receive a considered handover.
          </m.p>
          <m.div className="flex flex-wrap gap-3 md:col-span-7 md:col-start-6" {...t(0.18)}>
            <Link to="/contact" className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Start a project</Link>
            <Link to="/process" className="inline-flex h-12 items-center rounded-md border border-input px-6 font-semibold transition-colors hover:bg-secondary">How we work</Link>
          </m.div>
        </div>
      </section>

      <section aria-labelledby="services" className="container-site section-y border-t">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="services" className="text-step-2">What we do</h2>
            <p className="mt-3 text-muted-foreground">Product design and software development, shaped around the work your business needs done.</p>
          </div>
          <ol className="border-t md:col-span-8">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.06} className="border-b">
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7">
                  <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-step-1 font-semibold group-hover:text-primary">{s.name}</span>
                    <span className="mt-1 block text-muted-foreground">{s.short}</span>
                  </span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="process" className="bg-secondary/60">
        <div className="container-site section-y">
          <h2 id="process" className="max-w-xl text-step-2">A considered process, from planning through handover</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 0.06}>
                <span className="font-display text-sm font-semibold text-primary">Step {i + 1}</span>
                <h3 className="mt-2 text-step-1">{p.name}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <Link to="/process" className="link-draw mt-10 inline-block font-semibold text-primary">Read how an engagement works</Link>
        </div>
      </section>

      <Testimonials />
      <Faq items={GENERAL_FAQS} />
      <CtaBand />
    </>
  );
}
