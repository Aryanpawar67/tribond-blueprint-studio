import { createFileRoute } from "@tanstack/react-router";
import { inquirySubmissionSchema } from "@/lib/inquiry";

// Public inquiry endpoint (under /api/public, so it bypasses site auth).
// Security is enforced here: same-origin check, strict zod validation, a
// honeypot field, and a privileged write only after all checks pass.
export const Route = createFileRoute("/api/public/inquiries")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin) {
          let sameOrigin = false;
          try {
            sameOrigin = new URL(origin).host === request.headers.get("host");
          } catch {
            sameOrigin = false;
          }
          if (!sameOrigin) {
            return Response.json({ ok: false, error: "invalid_origin" }, { status: 403 });
          }
        }

        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
        }

        const parsed = inquirySubmissionSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json({ ok: false, error: "invalid_input" }, { status: 400 });
        }

        const { name, email, company, message, company_website } = parsed.data;
        if (company_website) {
          // Honeypot: acknowledge without storing, so bots learn nothing.
          return Response.json({ ok: true });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.from("inquiries").insert({
          name,
          email,
          company: company ?? null,
          message,
        });
        if (error) {
          console.error("Failed to store inquiry:", error.message);
          return Response.json({ ok: false, error: "server_error" }, { status: 500 });
        }

        return Response.json({ ok: true });
      },
    },
  },
});
