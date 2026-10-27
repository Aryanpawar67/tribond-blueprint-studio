<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Company identity, services, process and FAQs live only in `src/lib/site.ts`; pages, footer and JSON-LD read from it so names and contact details stay consistent.
- Per-route head tags go through `pageMeta()` in `src/lib/seo.ts`; JSON-LD must only describe content visible on that page.
- Motion uses `m.*` components under the root `LazyMotion`/`MotionConfig reducedMotion="user"`; animate only opacity and transform.
- Proof components (testimonials) render nothing when their data array is empty; never add placeholder proof.
- Render the supplied company logo through the shared Logo component, and keep the browser favicon as a small local square copy of the brand symbol for consistent identification.
- Online inquiries POST to `/api/public/inquiries`; submissions are validated with the zod schema in `src/lib/inquiry.ts` and stored in the `inquiries` table via the service-role client inside the handler. Never read inquiry rows from client code (no anon/authenticated policies exist).
