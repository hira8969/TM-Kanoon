# TM Kanoon — Complete SEO Audit, Implementation & 90-Day Roadmap

**Domain:** `https://www.tmkanoon.com/`  
**Stack:** React 19 + Vite 6 (`client/`), Express/Node (`server/`), Vercel Hosting  

---

## 1. Before-and-After Audit Summary

| SEO Parameter | Before | After |
|---|---|---|
| `robots.txt` | Missing | Added (`Allow: /` + Sitemap URL) |
| `sitemap.xml` | Missing | Added with 77 canonical URLs |
| Per-page Title & Meta Description | Static single title in `index.html` | Dynamic per-route titles, descriptions, OG & Twitter cards via `SeoManager.jsx` |
| Canonical URLs | Missing | Dynamic `<link rel="canonical">` on every route |
| Structured Data (JSON-LD) | Missing | `LegalService`, `WebSite`, `Service`, `BreadcrumbList`, `Article`, `FAQPage`, `ContactPage` |
| Service Landing Pages | Single `/services` grid + modal | Dedicated crawlable pages (`/trademark-registration`, `/trademark-search`, `/trademark-objection`, `/trademark-renewal`, `/trademark-assignment`, `/brand-protection`, `/trademark-opposition`, `/trademark-status`, `/trademark-registration-fees`, `/logo-registration`, `/brand-registration`) |
| 45 Trademark Classes | Missing | Full `/trademark-classes` directory + `/trademark-class/1`..`/trademark-class/45` |
| Blog & Knowledge Base | Missing | `/blog` + 8 legally informed guides (`/blog/:slug`) with `Article` schema |
| Free Interactive Tools | Missing | `/tools` (Fee Estimator, Quick Class Finder, 10-Year Renewal Calculator) |
| 404 Handling | Fell back to `index.html` without 404 UI | Custom `NotFoundPage` with `noindex, nofollow` |
| Code Splitting | Single JS bundle | `React.lazy` + `Suspense` route-level chunking |
| Analytics & Search Console | Missing | Google Search Console verified + sitemap submitted; GA4/GTM ready via `VITE_GA_MEASUREMENT_ID` / `VITE_GTM_ID` |

---

## 2. Keyword-to-Page Mapping

| Target Keyword | Target URL |
|---|---|
| Trademark registration online in India | `/` & `/trademark-registration` |
| Trademark search India / check brand name | `/trademark-search` |
| Trademark objection reply / Section 9 & 11 | `/trademark-objection` |
| Trademark renewal online (Form TM-R) | `/trademark-renewal` |
| Trademark registration fees in India | `/trademark-registration-fees` & `/tools` |
| Trademark opposition / brand protection | `/trademark-opposition` & `/brand-protection` |
| Trademark assignment & licensing | `/trademark-assignment` |
| Trademark class search (1–45) | `/trademark-classes` & `/trademark-class/:number` |
| Trademark guides, documents, TM vs ® | `/blog` & `/blog/:slug` |

---

## 3. Remaining Manual Steps (Account-Specific)

1. **Review & Deploy Local Changes:** Review `git status` / `git diff`, then commit and push to `main` (per your instruction, these new pages are kept local until you review and approve).
2. **Google Analytics 4 & Tag Manager:** Add `VITE_GA_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`) or `VITE_GTM_ID` in Vercel → Project Settings → Environment Variables, then redeploy.
3. **Bing Webmaster Tools:** Import your verified Google Search Console property at `https://www.bing.com/webmasters/` and submit `https://www.tmkanoon.com/sitemap.xml`.
4. **Google Business Profile (if eligible for in-person Bhubaneswar chamber visits):** Verify `TM Kanoon` at `https://www.google.com/business/` with your exact office address (`Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha - 751001`) and `+91 83398 88868`.
5. **Resubmit Sitemap After Deploying:** Once the updated `sitemap.xml` (77 URLs) is live, click **Resubmit** in Google Search Console → Sitemaps.

---

## 4. 90-Day Growth Roadmap

- **Days 1–7 (Technical & Indexing):** Deploy updated build, monitor Search Console coverage for all 77 URLs, connect GA4 & Bing Webmaster Tools, test Rich Results (`https://search.google.com/test/rich-results`).
- **Days 8–30 (On-Page & Local):** Review each service page and top classes (3, 5, 9, 25, 30, 35, 41, 42, 43, 45) for clarity and legal accuracy; set up Google Business Profile if eligible.
- **Days 31–60 (Content & Authority):** Publish 2–3 legally reviewed guides/week (industry-specific guides for clothing, restaurants, IT/SaaS, Amazon sellers, MSMEs) and earn genuine legal/startup directory mentions.
- **Days 61–90 (Conversion & Iteration):** Review Search Console queries/CTR and GA4 consultation clicks (`consultation_cta_click`, `phone_click`, `tool_fee_calculator`) to refine titles, FAQs, and CTAs.

