import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/Legal";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta({ title: "Terms of use | Tribond Innovations LLP", description: "The terms that apply when you use the Tribond Innovations LLP website. Project work is governed separately by a signed agreement for each engagement we take on.", path: "/terms" }),
  component: () => (
    <LegalPage title="Terms of use">
      <p>These terms cover use of this website, operated by {SITE.legalName}.</p>
      <h2>Website content</h2>
      <p>Content here is general information about our services and is not a binding offer. Any project is governed by a separate written agreement.</p>
      <h2>Intellectual property</h2>
      <p>The site's text, design and logo belong to {SITE.legalName} unless stated otherwise.</p>
      <h2>Liability</h2>
      <p>We work to keep the site accurate but do not guarantee it is error-free. Use it at your own discretion.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. [CONFIRM: jurisdiction city]</p>
    </LegalPage>
  ),
});
