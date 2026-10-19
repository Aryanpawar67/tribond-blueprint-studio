import { SITE } from "./site";

export function pageMeta(opts: { title: string; description: string; path: string; type?: string }) {
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: opts.path },
      { property: "og:type", content: opts.type ?? "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
    ],
    links: [{ rel: "canonical", href: opts.path }],
  };
}

export const orgRef = { "@type": "Organization", name: SITE.legalName, url: "/" };

export function jsonLd(data: object) {
  return { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", ...data }) };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.path })),
  });
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return jsonLd({
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
}
