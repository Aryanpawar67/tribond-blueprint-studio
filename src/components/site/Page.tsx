import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function Breadcrumbs({ items }: { items: { name: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link to="/" className="link-draw hover:text-foreground">Home</Link></li>
        {items.map((it) => (
          <li key={it.name} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            {it.to ? <a href={it.to} className="link-draw hover:text-foreground">{it.name}</a> : <span aria-current="page" className="text-foreground">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ crumbs, eyebrow, title, lead }: { crumbs: { name: string; to?: string }[]; eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <section className="container-site pt-10 pb-12 md:pt-14 md:pb-16">
      <Breadcrumbs items={crumbs} />
      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 text-step-3">{title}</h1>
        </div>
        {lead && <div className="measure text-step-1 leading-relaxed text-muted-foreground md:col-span-10">{lead}</div>}
      </div>
    </section>
  );
}

export function Faq({ items, title = "Questions we're asked" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section aria-labelledby="faq" className="container-site section-y border-t">
      <div className="grid gap-10 md:grid-cols-12">
        <h2 id="faq" className="text-step-2 md:col-span-4">{title}</h2>
        <dl className="divide-y border-y md:col-span-8">
          {items.map((f) => (
            <div key={f.q} className="py-6">
              <dt className="font-display text-lg font-semibold">{f.q}</dt>
              <dd className="measure mt-2 text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end">
        <div>
          <h2 className="text-step-3">Have something to build?</h2>
          <p className="mt-3 max-w-xl opacity-80">Share your goals and what you need help with. We will discuss the project and a suitable next step.</p>
        </div>
        <Link to="/contact" className="inline-flex h-12 items-center rounded-md bg-brand-gradient px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90">Start a project</Link>
      </div>
    </section>
  );
}

export function LastUpdated({ date }: { date: string }) {
  return <p className="text-sm text-muted-foreground">Last updated <time dateTime={date}>{new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time></p>;
}
