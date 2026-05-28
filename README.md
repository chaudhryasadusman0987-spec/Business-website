# Business Website

A Next.js 14 prototype for an Australia-based business. Designed to be deployed for free on Vercel and demoed to company members before a production build.

---

## Running locally

**Prerequisites:** Node.js 18 or later.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site hot-reloads on every file save.

To do a production build locally (same check Vercel runs):

```bash
npm run build
npm start
```

---

## Editing content, prices, and services

All business data lives in `src/data/`. You never need to touch a component to update prices or content.

### Business name, contact details, tagline

**File:** `src/data/site.ts`

```ts
export const site = {
  name: 'SecureVision Australia',   // ← change the business name here
  tagline: '...',
  contact: {
    phone: '1300 XXX XXX',          // ← update phone
    email: 'info@...',              // ← update email
    address: 'Sydney, NSW',
  },
  domain: 'https://...',
}
```

Changing `name` here updates the header, footer, page titles, and quote wizard header everywhere at once.

---

### CCTV product prices

**File:** `src/data/cctv-products.ts`

```ts
export const cctvProducts = [
  { id: 'cctv', label: 'CCTV Camera', unitPrice: 299, ... },
  { id: 'alarm', label: 'Alarm System', unitPrice: 799, ... },
  // ...
]

export const cctvPricing = {
  installFee: 150,   // ← flat per-job install fee
  gstRate: 0.1,      // ← 10% GST
}
```

Changing `unitPrice` here updates the products page, the quote wizard, and the quote summary simultaneously.

---

### Car rental vehicles and rates

**File:** `src/data/car-rental-products.ts`

```ts
export const vehicles = [
  { id: 'economy', name: 'Economy Sedan', dailyRate: 59, weeklyRate: 349, ... },
  // ...
]
```

Add a new vehicle by copying an existing entry and giving it a unique `id`.

---

### Renaming the business

The business name is set in exactly one place:

**File:** `src/data/site.ts`

```ts
export const site = {
  name: 'SecureVision Australia',   // ← change this one line
  ...
}
```

Saving the file instantly updates the site header, footer, every page `<title>`, meta descriptions, and the quote wizard header — nothing else needs to change.

---

### Adding a new service

1. Add an entry to `src/data/services.ts` (drives the home page grid and navigation).
2. Create the route folder: `src/app/services/<your-slug>/`.
3. Add `page.tsx`, `products/page.tsx`, and `quote/page.tsx` following the existing CCTV pattern.
4. Create a data file at `src/data/<your-slug>-products.ts`.

---

## Deploying to Vercel (free)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
```

Create a new repository at [github.com/new](https://github.com/new) (keep it private if preferred), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

---

### Step 2 — Import at Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (free account).
2. Click **Add New → Project**.
3. Select your GitHub repository and click **Import**.
4. Vercel auto-detects Next.js — leave all settings as default.
5. Click **Deploy**.

Vercel builds and deploys in about 60 seconds. You'll get a free URL like:

```
https://your-repo-name.vercel.app
```

Share this URL with company members for the demo.

---

### Step 3 — Every future update

Push to the `main` branch and Vercel re-deploys automatically:

```bash
git add .
git commit -m "Update CCTV prices"
git push
```

---

### Step 4 — Adding a custom domain (later)

1. In the Vercel dashboard, open your project → **Settings → Domains**.
2. Click **Add Domain** and enter your domain (e.g. `securevision.com.au`).
3. Vercel shows you two DNS records (usually a CNAME and/or A record).
4. Log in to your domain registrar (e.g. GoDaddy, Namecheap, Cloudflare) and add those records.
5. Vercel automatically provisions an SSL certificate — usually active within a few minutes.

---

## Project structure

```
src/
  app/
    page.tsx                          Home page
    layout.tsx                        Root layout (Header + Footer on every page)
    services/
      cctv-installation/
        page.tsx                      CCTV landing page (ad target)
        products/page.tsx             Product grid
        quote/page.tsx                5-step quote wizard
      car-rental/
        page.tsx                      Car rental landing page (ad target)
        vehicles/page.tsx             Fleet & pricing grid
        quote/page.tsx                Booking/quote form
  components/
    Header.tsx                        Sticky site nav (mobile-responsive)
    Footer.tsx                        Site footer
    ServiceCard.tsx                   Home page service grid card
    QuoteWizard.tsx                   CCTV 5-step quote wizard (client component)
    CarRentalQuoteForm.tsx            Car rental booking form (client component)
  data/
    site.ts                           ← Business name, contact, domain
    services.ts                       ← Master service list
    cctv-products.ts                  ← CCTV prices, install fee, GST rate
    car-rental-products.ts            ← Vehicle rates
```

---

## Tech stack

- **Next.js 14** (App Router) — React framework
- **TypeScript** — type-safe code
- **Tailwind CSS** — utility-first styling
- **lucide-react** — icons
- **Vercel** — deployment (free tier)

No database, no auth, no backend. Everything is static — fast, free, and easy to hand off.
