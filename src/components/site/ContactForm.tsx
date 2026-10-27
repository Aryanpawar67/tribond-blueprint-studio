import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";

const field = "mt-2 block w-full rounded-md border border-input bg-card px-3.5 py-3 text-base text-foreground aria-[invalid=true]:border-destructive";
const label = "text-sm font-semibold";

type Status = "idle" | "submitting" | "sent" | "error";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("company_website")) {
      // Honeypot filled: pretend success without sending anything.
      setStatus("sent");
      return;
    }
    const data = Object.fromEntries(fd) as unknown as Inquiry;
    const errs = validateInquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, company_website: "" }),
      });
      if (!res.ok) throw new Error(`inquiry failed: ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="rounded-md border border-border bg-card p-8">
        <h2 className="text-xl font-semibold">Thank you, your inquiry has been received.</h2>
        <p className="mt-3 max-w-prose text-muted-foreground">
          We have your message and will reply at the email address you provided. If anything is urgent in the meantime,
          you can also reach us at <a href={`mailto:${SITE.email}`} className="link-draw text-primary">{SITE.email}</a> or{" "}
          <a href={`tel:${SITE.phone.replaceAll(" ", "")}`} className="link-draw text-primary">{SITE.phone}</a>.
        </p>
      </div>
    );
  }

  const err = (k: keyof Inquiry) => errors[k] && <p id={`${k}-error`} className="mt-1.5 text-sm text-destructive">{errors[k]}</p>;
  const a11y = (k: keyof Inquiry) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" autoComplete="name" className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} {...a11y("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="company" className={label}>Company <span className="font-normal text-muted-foreground">(optional)</span></label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="message" className={label}>What are you working on?</label>
        <textarea id="message" name="message" rows={6} className={field} {...a11y("message")} />
        {err("message")}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send inquiry"}
      </button>
      <div role="status" aria-live="polite">
        {status === "error" && (
          <p className="text-destructive">
            Something went wrong and your message was not sent. Please try again, or email us directly at{" "}
            <a href={`mailto:${SITE.email}`} className="link-draw text-primary underline">{SITE.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
