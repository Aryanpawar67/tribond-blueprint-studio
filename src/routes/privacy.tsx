import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/Legal";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta({ title: "Privacy policy | Tribond Innovations LLP", description: "How Tribond Innovations LLP handles personal information you share through this website, including inquiry details, retention and your rights to access or delete them.", path: "/privacy" }),
  component: () => (
    <LegalPage title="Privacy policy">
      <p>This policy explains what {SITE.legalName} collects through this website and how it is used.</p>
      <h2>What we collect</h2>
      <p>When you send an inquiry, we receive the name, email, company and message you choose to share. We do not run analytics or advertising trackers on this site.</p>
      <h2>How we use it</h2>
      <p>Only to reply to your inquiry and, if we work together, to manage the engagement. We do not sell or share it for marketing.</p>
      <h2>Retention and your rights</h2>
      <p>You can ask us to show, correct or delete what we hold about you by contacting us using the details on the contact page. Applicable law, including India's Digital Personal Data Protection Act, 2023, may give you further rights.</p>
    </LegalPage>
  ),
});
