import { createFileRoute } from "@tanstack/react-router";
import { PROCESS, GENERAL_FAQS } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { CtaBand, Faq, PageHeader } from "@/components/site/Page";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/process")({
  head: () => ({
    ...pageMeta({
      title: "How we work | Tribond Innovations LLP",
      description: "How a Tribond engagement runs: a free discovery call, a written scope you approve, a build in short reviewed cycles, and a full handover of code and accounts.",
      path: "/process",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "How we work", path: "/process" }]), faqLd(GENERAL_FAQS)],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "How we work" }]} eyebrow="Process" title="How an engagement works" lead="The same four steps for every project. Timelines are set per project in the written scope, not promised up front." />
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
