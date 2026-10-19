import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";

const field = "mt-2 block w-full rounded-md border border-input bg-card px-3.5 py-3 text-base text-foreground aria-[invalid=true]:border-destructive";
const label = "text-sm font-semibold";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "unavailable">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return; // honeypot: silently drop bots
    const data = Object.fromEntries(fd) as unknown as Inquiry;
    const errs = validateInquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    if (!SITE.email) { setStatus("unavailable"); return; }
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "-"}\n\n${data.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project inquiry from " + data.name)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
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
      <button type="submit" className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Send inquiry</button>
      <div role="status" aria-live="polite">
        {status === "sent" && <p className="text-success">Your email app should now open with the message filled in. Press send there to reach us.</p>}
        {status === "unavailable" && <p className="text-destructive">Online inquiries are not connected yet, so this message was not sent. Please use the contact details on this page.</p>}
      </div>
    </form>
  );
}
