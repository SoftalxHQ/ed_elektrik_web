# ED Elektrik website

Public marketing site for ED Elektrik (electrical engineering, FTTH, solar, and power solutions). This is the company website visitors use. It is **not** the staff PMS (`eds-elektrik-pms`) and it does not talk to the API (`ed-elektriks-api`).

## Local setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: set `NEXT_PUBLIC_SITE_URL` to the public origin (for example `https://edelektrik.com`) so Open Graph URLs, `robots.txt`, and `sitemap.xml` use the real host. Without it, sitemap/robots fall back to the incoming request host.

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

## Enquiry email and Turnstile

Copy `.env.example` to `.env.local` for local work. On Vercel, set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `0x4AAAAAAGevpXeP9EuW9e3J` |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret (Vercel; never in git) |
| `TURNSTILE_HOSTNAMES` | Production: `edelektrik.com,www.edelektrik.com` |
| `SMTP_HOST` | `smtp.mailgun.org` |
| `SMTP_PORT` | `587` (STARTTLS; Mailgun also supports 465 SSL, 2525, 25) |
| `SMTP_USER` | same as the API |
| `SMTP_PASS` | same as the API |
| `SMTP_FROM` | `ED Elektrik <noreply@edelektrik.com>` |
| `ENQUIRY_TO` | `hello@edelektrik.com` |

Create a Turnstile widget with hostnames `edelektrik.com`, `www.edelektrik.com`, `pms.edelektrik.com`, and `localhost`. Failed Turnstile checks never send mail.

The PMS app also needs `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. The API needs `TURNSTILE_SECRET_KEY` in Kamal (`config/turnstile_secret.yml`).

Vercel Analytics loads only when `NODE_ENV=production`.
