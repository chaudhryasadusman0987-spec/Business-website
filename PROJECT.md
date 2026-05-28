# PROJECT.md — Business Website Prototype

> This file is the source of truth for Claude Code. Read it fully before doing any
> work. When the user gives a short instruction, interpret it in the context of
> this document. Keep this file updated as the project evolves.

---

## 1. What this is

A **website prototype** for an Australia-based business, built to be demoed to
company members and deployed for free on **Vercel**. It is not yet a production
system — there is no real backend, database, or auth. All editable content lives
in flat data files so it can later be swapped for a real dashboard/API.

The owner runs **paid ads to individual service landing pages**, so each service
has its own focused, conversion-oriented landing page (not just a section on the
home page).

> **Business name is NOT decided yet.** It is a single placeholder that must be
> changeable in ONE place. See section 5a (Business name) — this is a hard rule.

---

## 2. Tech stack (do not change without asking)

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **src/ directory** layout
- Mock/static data in `src/data/*.ts` (single source of truth for all prices and content)
- Deployment target: **Vercel free tier** (also compatible with Netlify/Cloudflare Pages)
- Icons: Tabler Icons (CDN) or `lucide-react` equivalents
- No real backend yet. Email/CRM/dashboard calls are **commented placeholders only**.

---

## 3. Site architecture

```
/                                  Home — all services, links to each landing page
/services/cctv-installation        CCTV landing page (ad target)
/services/cctv-installation/products   CCTV products + prices
/services/cctv-installation/quote      5-step quote wizard (already designed, port faithfully)
/services/car-rental               Car rental landing page (ad target)
/services/car-rental/vehicles      Vehicles/products + prices
/services/car-rental/quote         Booking/quote form (placeholder logic for now)
```

Future services will be added the same way. Adding a service must be possible by
editing **one config file** (`src/data/services.ts`) plus creating its route folder.

---

## 4. Folder / file conventions

```
src/
  app/
    layout.tsx                     Root layout (header + footer)
    page.tsx                       Home
    services/
      cctv-installation/
        page.tsx                   Landing
        products/page.tsx
        quote/page.tsx             Client component (the wizard)
      car-rental/
        page.tsx
        vehicles/page.tsx
        quote/page.tsx
  components/                      Reusable UI (Header, Footer, ServiceCard, ProductCard, etc.)
  data/
    site.ts                        Business name (placeholder), domain URL, contact, tagline
    services.ts                    Master list of services (drives home grid)
    cctv-products.ts               CCTV products + PRICES + installFee + gstRate  ← single source of truth
    car-rental-products.ts         Vehicles + rates
  styles/ or app/globals.css       Tailwind + a few CSS variables for the green theme
```

**Rule:** No price or business detail is ever hard-coded inside a component.
It always comes from `src/data/`. Mark every spot a real dashboard/API will
later replace with: `// TODO(dashboard): replace with API call`.

---

## 5a. Business name (HARD RULE — name not decided yet)

The business name has **not been chosen**. It must live as a single placeholder
that can be renamed in ONE place, after which the whole site updates.

**Implemented as** `site.name` in `src/data/site.ts`:

```ts
export const site = {
  name: 'SecureVision Australia',  // ← CHANGE BUSINESS NAME HERE
  tagline: '...',
  contact: { ... },
  domain: '...',
}
```

Rules:
- EVERY visible occurrence of the business name reads from `site.name`:
  header, footer, home hero, all landing pages, the quote wizard header,
  the success screen, every page `<title>`, and meta descriptions.
- Do **not** hard-code any business name anywhere.
- Use a neutral text wordmark (the name in theme green) as the logo for now —
  nothing should depend on a fixed brand or logo image.
- README.md includes a **"Renaming the business"** section explaining this.

## 5. Branding & design

- **Theme color:** green — primary `#0F6E56`, light accent `#5DCAA5`, tint background `#E1F5EE`.
- Clean, modern, professional. Mobile-first (ads drive mostly mobile traffic).
- CSS variables already used by the quote template: `--color-text-primary`,
  `--color-text-secondary`, `--color-background-primary`, `--color-background-secondary`,
  `--color-border-tertiary`, `--color-border-secondary`, `--border-radius-md`,
  `--border-radius-lg`, `--font-sans`. Define these in `globals.css`.
- Business name is a placeholder (see section 5a). The quote template's
  `"SecureVision Australia"` header is replaced with `site.name` from
  `src/data/site.ts` so the name is set in exactly one place.

---

## 6. The CCTV quote wizard (important)

The owner already designed this as a standalone HTML/CSS/JS file. It must be
**ported faithfully** into a React client component at
`/services/cctv-installation/quote`.

Behaviour to preserve exactly:

1. **Step 1 — Property type:** Residential / Commercial / Industrial / Strata (single select)
2. **Step 2 — Solutions (multi-select):** CCTV, Alarm, Access Control, Intercom, Perimeter, Smoke
3. **Step 3 — Quantities:** show a +/- counter only for the solutions chosen in step 2
4. **Step 4 — Install timing:** ASAP / 2 weeks / this month / just exploring (single select)
5. **Step 5 — Contact details + instant quote:** name, email, phone, suburb, source;
   live quote summary; then a **success screen** ("Quote sent successfully", valid 30 days badge)

Pricing logic (move into `src/data/cctv-products.ts` as the shared source of truth):

- Per-item prices: CCTV `$299`, Alarm `$799`, Access `$499`, Intercom `$349`,
  Perimeter `$599`, Smoke `$149`
- **Install fee:** `$150`
- **GST:** 10%, shown separately, included in total
- Currency: AUD, formatted with `toLocaleString('en-AU')`
- A 5-segment progress bar that fills as steps complete

Porting rules:
- Convert inline `onclick` to React state/handlers; keep the step state machine.
- The products subpage and the quote form **share the same prices** from `cctv-products.ts`.
- On final submit: do **not** send a real email. Show the success screen and leave
  `// TODO(backend): POST to /api/quote (email + CRM)` where the real call goes.
- Replace the template's `"SecureVision Australia"` header text with `site.name`
  from `src/data/site.ts` (see section 5a — no hard-coded business name).

---

## 7. Car rental service

Same landing/products/quote pattern. The quote/booking logic is **not designed yet**,
so build a clean form with a clearly-commented placeholder calculation function the
owner will replace later.

---

## 8. Quality bar / definition of done for each phase

- `npm run dev` works with no console errors
- `npm run build` passes (run it and fix errors before declaring a phase done)
- Responsive on mobile and desktop
- Per-page `<title>` and meta description (these are SEO/ad landing pages)
- No hard-coded prices or business info inside components
- No hard-coded business name anywhere — all from `fullSiteName` (section 5a)
- New/changed editable content is in `src/data/`

---

## 9. Deployment (document in README.md)

Free path: push to GitHub → import the repo at vercel.com → auto-deploy → free
`*.vercel.app` URL to share with company members. Custom domain added later in
Vercel's domain settings. README must spell out each step plus how a non-developer
edits prices/services (which file to open).

---

## 10. Working style for Claude Code

- Build in **phases** (see the user's prompts). Don't scaffold everything blindly;
  do one phase, verify it builds, then continue.
- Explain structure briefly as you go; keep edits focused.
- Prefer editing `src/data/` over touching components when content changes.
- Ask before adding new dependencies or changing the stack.
- Keep this PROJECT.md updated if architecture decisions change.