import { Link } from "@tanstack/react-router";
import { SERVICES, SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const h = "text-sm font-semibold text-foreground";
  const a = "link-draw text-sm text-muted-foreground hover:text-foreground";
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container-site grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-14 w-48" />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{SITE.tagline} {SITE.description}</p>
          <address className="mt-6 text-sm not-italic text-muted-foreground">
            <strong className="font-semibold text-foreground">{SITE.legalName}</strong>
            <br />
            {SITE.location}
            <br />
            <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a className={a} href={`tel:${SITE.phone.replaceAll(" ", "")}`}>{SITE.phone}</a>
            <br />
            <a className={a} href={`tel:${SITE.phone.replaceAll(" ", "")}`}>{SITE.phone}</a>
            <br />
            <a className={a} href={`tel:${SITE.phone.replaceAll(" ", "")}`}>{SITE.phone}</a>
          </address>
        </div>
        <div className="md:col-span-3">
          <h2 className={h}>Services</h2>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className={a}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className={h}>Company</h2>
          <ul className="mt-4 space-y-2">
            <li><Link to="/process" className={a}>How we work</Link></li>
            <li><Link to="/about" className={a}>About</Link></li>
            <li><Link to="/contact" className={a}>Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className={h}>Legal</h2>
          <ul className="mt-4 space-y-2">
            <li><Link to="/privacy" className={a}>Privacy policy</Link></li>
            <li><Link to="/terms" className={a}>Terms of use</Link></li>
            <li><Link to="/cookies" className={a}>Cookie notice</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-site border-t py-6 text-xs text-muted-foreground">
        © {year} {SITE.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
