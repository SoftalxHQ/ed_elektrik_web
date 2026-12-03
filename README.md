# ED Elektriks website

Public marketing site for ED Elektriks (electrical engineering, FTTH, solar, and power solutions). This is the company website visitors use. It is **not** the staff PMS (`eds-elektrik-pms`) and it does not talk to the API (`ed-elektriks-api`).

## Local setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: set `NEXT_PUBLIC_SITE_URL` to the public origin (for example `https://edelektriks.com`) so Open Graph URLs, `robots.txt`, and `sitemap.xml` use the real host. Without it, sitemap/robots fall back to the incoming request host.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com pnpm dev
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/projects` | Selected work |
| `/quote` | Request a quote |
| `/contact` | Contact / enquiry |
| `/privacy` | Privacy |
| `/terms` | Terms |

## Scripts

```bash
pnpm dev      # local Next.js server
pnpm build    # production build
pnpm start    # serve the production build
```

Package manager is **pnpm** (`packageManager` in `package.json`).

## What is still placeholder

- Contact details (email, phone, address, hours, WhatsApp) are labelled as placeholders until verified business details are added in `app/contact/page.tsx`.
- The quote and enquiry forms are UI only. Nothing is sent or stored until a submission service is connected (`components/enquiry-form`).

Vercel Analytics loads only when `NODE_ENV=production`.
