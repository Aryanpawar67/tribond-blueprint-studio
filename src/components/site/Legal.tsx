import type { ReactNode } from "react";
import { PageHeader, LastUpdated } from "./Page";
import { SITE } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article>
      <PageHeader crumbs={[{ name: title }]} eyebrow="Legal" title={title} />
      <div className="container-site border-t py-12">
        <p className="measure rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm">Draft template. To be reviewed with legal counsel before relying on it.</p>
        <div className="measure mt-8 space-y-6 text-muted-foreground [&_h2]:mt-10 [&_h2]:text-step-1 [&_h2]:text-foreground">{children}</div>
        <div className="mt-10"><LastUpdated date={SITE.updated} /></div>
      </div>
    </article>
  );
}
