# OpsStack SA — Deployment Guide

## Prerequisites
- Node.js 18+
- PostgreSQL 14+ database
- Vercel account (recommended) or any Node.js host

## Local Setup

1. **Clone and install**
```bash
cd OpsStackSA
npm install
```

2. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your DATABASE_URL and other values
```

3. **Set up the database**
```bash
# Push schema to your database
npm run db:push

# Run the seed data (categories, industries, vendors, guides)
npm run db:seed
```

4. **Generate Prisma client**
```bash
npm run db:generate
```

5. **Run development server**
```bash
npm run dev
# Opens on http://localhost:3000
```

6. **Generate programmatic pages** (after seeding)
- Visit http://localhost:3000/admin/page-generator
- Generate: City×Category pages, Comparison pages, Alternative pages, Best-For pages

---

## Vercel Deployment

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL` — your PostgreSQL connection string
   - `NEXT_PUBLIC_SITE_URL` — your live domain (e.g. `https://opsstacksa.co.za`)
   - `NEXT_PUBLIC_GA4_ID` — your GA4 measurement ID

4. Vercel will run `npm run build` automatically.

> **Note:** Run `npm run db:seed` once after your first deployment.

---

## Database Options

**Recommended for production:**
- [Neon](https://neon.tech) — serverless Postgres, generous free tier
- [Supabase](https://supabase.com) — Postgres + bonus features
- [Railway](https://railway.app) — simple hosted Postgres

**Connection string format:**
```
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require
```

---

## Admin Panel

Access at `/admin`. No auth is configured by default — add middleware or a simple session check before going live.

Recommended: add [NextAuth.js](https://next-auth.js.org/) or [Clerk](https://clerk.com) to protect `/admin/**`.

---

## Content Workflow

1. **Add vendors** via `/admin/vendors` or directly in the DB
2. **Link vendors** to categories and industries
3. **Add pricing tiers** and features per vendor
4. **Generate pages** via `/admin/page-generator`
5. **Add guides** via admin or DB to drive organic traffic
6. **Add FAQs** per category and vendor for schema markup

---

## SEO Checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to live domain
- [ ] Submit sitemap at `https://yourdomain.com/sitemap.xml` to Google Search Console
- [ ] Set GA4 ID in environment variables
- [ ] Add affiliate disclosures on all vendor pages
- [ ] Verify canonical tags are rendering correctly
- [ ] Run Lighthouse audit after first deployment

---

## Analytics Event Plan

Events tracked (add to `trackEvent()` calls):

| Event | Trigger |
|-------|---------|
| `vendor_click` | User clicks affiliate/visit link |
| `lead_submit` | Lead form submitted |
| `quiz_start` | Recommendation quiz started |
| `quiz_complete` | Recommendation results shown |
| `compare_view` | Comparison page viewed |
| `category_view` | Category page viewed |
| `guide_view` | Guide page viewed |

---

## Internal Linking Logic

The platform uses the following internal linking strategy:
- Category pages link to vendor profiles + comparison pages + guides
- Vendor pages link to comparison pages + alternative pages + category
- Industry pages link to relevant category pages + vendor profiles
- City pages link to the base category page + local vendors
- Guides link to relevant vendor profiles and category pages
- Recommendation results link to vendor profiles + demo forms
