import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SERVICES, SITE } from "@/lib/site";
import primaryLogo from "@/assets/rennexa-primary.png.asset.json";

function NotFoundComponent() {
  return (
    <section className="container-site section-y">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-step-3">This page does not exist</h1>
      <p className="measure mt-4 text-muted-foreground">The link may be old or mistyped. These pages might help:</p>
      <ul className="mt-6 space-y-2">
        <li><Link to="/" className="link-draw text-primary">Home</Link></li>
        {SERVICES.map((s) => (
          <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="link-draw text-primary">{s.name}</Link></li>
        ))}
        <li><Link to="/contact" className="link-draw text-primary">Contact us</Link></li>
      </ul>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <section className="container-site section-y">
      <h1 className="text-step-2">This page didn't load</h1>
      <p className="mt-2 text-muted-foreground">Something went wrong on our end. Try again or go back home.</p>
      <div className="mt-6 flex gap-3">
        <button onClick={() => { router.invalidate(); reset(); }} className="inline-flex h-11 items-center rounded-md bg-primary px-4 font-semibold text-primary-foreground">Try again</button>
        <a href="/" className="inline-flex h-11 items-center rounded-md border px-4 font-semibold">Go home</a>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#2f5cff" },
      { property: "og:site_name", content: SITE.legalName },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: SITE.name,
              legalName: SITE.legalName,
              url: "/",
              logo: primaryLogo.url,
              description: SITE.description,
              slogan: SITE.tagline,
              telephone: SITE.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: SITE.location.split(", ")[0],
                addressRegion: SITE.location.split(", ")[1],
                addressCountry: "IN",
              },
              ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
              ...(SITE.email ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email } } : {}),
            },
            { "@type": "WebSite", name: SITE.legalName, url: "/" },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <Outlet />
          </main>
          <Footer />
        </MotionConfig>
      </LazyMotion>
    </QueryClientProvider>
  );
}
