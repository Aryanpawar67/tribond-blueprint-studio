import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/Legal";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/cookies")({
  head: () => pageMeta({ title: `Cookie notice | ${SITE.legalName}`, description: "This website sets no analytics, advertising or tracking cookies. This notice explains that and what would change if we ever decide to add analytics in future.", path: "/cookies" }),
  component: () => (
    <LegalPage title="Cookie notice">
      <p>This website does not set analytics, advertising or tracking cookies, so no cookie banner is shown.</p>
      <h2>If this changes</h2>
      <p>If we add analytics in future, we will update this notice and ask for your consent before setting any non-essential cookie.</p>
    </LegalPage>
  ),
});
