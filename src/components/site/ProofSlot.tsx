// Renders nothing until verified testimonials are supplied. Never add placeholder quotes.
export type Testimonial = { quote: string; name: string; role: string; company: string };
export const TESTIMONIALS: Testimonial[] = []; // [CONFIRM: verified testimonials]

export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section aria-labelledby="proof" className="container-site section-y border-t">
      <h2 id="proof" className="text-step-2">What clients say</h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-2">
        {TESTIMONIALS.map((t) => (
          <li key={t.name}>
            <figure>
              <blockquote className="text-step-1">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{t.name}, {t.role}, {t.company}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
