import { createFileRoute } from "@tanstack/react-router";
import { PROCESS, GENERAL_FAQS, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { CtaBand, Faq, PageHeader } from "@/components/site/Page";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/process")({
  head: () => ({
    ...pageMeta({
      title: `How we work | ${SITE.legalName}`,
      description: "A clear project process, from an initial conversation and written proposal through development reviews and an agreed handover.",
      path: "/process",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "How we work", path: "/process" }]), faqLd(GENERAL_FAQS)],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "How we work" }]} eyebrow="Process" title="A clear process from first conversation to handover" lead="Expect a shared plan, clear points for review and agreed milestones. The schedule and deliverables are tailored to the scope of each project." />
      <ol className="container-site pb-16">
        {PROCESS.map((p, i) => (
          <Reveal as="li" key={p.name} className="grid gap-4 border-t py-10 md:grid-cols-12">
            <span className="font-display text-step-2 font-bold text-primary md:col-span-2">0{i + 1}</span>
            <h2 className="text-step-2 md:col-span-4">{p.name}</h2>
            <p className="measure text-muted-foreground md:col-span-6">{p.text}</p>
          </Reveal>
        ))}
      </ol>
      <Faq items={GENERAL_FAQS} />
      <CtaBand />
    </>
  );
}
