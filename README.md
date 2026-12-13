# BambooPulp.com — enhanced site v1 (2026-12-13)

Independent category-authority resource on bamboo pulp, replacing the
Google Sites gate page ("Terms of Use / Coming Soon!"). Audit:
`~/workspace/domainadmin-os/audits/bamboopulp.com-2026-12-13.md`.

## Built (`site/`, 19 pages, ~340 KB, zero dependencies)
index, what-is-bamboo-pulp, how-its-made, bamboo-vs-wood-vs-recycled,
applications, sustainability, sourcing-guide, certifications, guides +
3 guide articles, faq (9 Q&As, FAQPage schema), inquiry (copyable
template, no fake backend, no prices/MOQs), about, terms, privacy,
offline, 404. Plus CNAME, sitemap, AI-crawler robots.txt, llms.txt +
llms-full.txt, humans.txt, .well-known/security.txt, PWA manifest +
network-first SW, original SVG bamboo mark + PNG icons + OG image,
per-page meta/OG/Twitter/canonical, JSON-LD @graph, 3-column footer,
AA contrast, 44px+ targets, reduced-motion, dark mode, no trackers/
external fonts/CDN, core content works without JS.

Claims discipline: sourced/dated figures only (BioResources 2019/2024,
NRDC 2021/2025, FAO 2020, FTC guidance/enforcement, INBAR 2021,
Forfora et al. 2025 LCA). Refused as fact: 35%-more-oxygen,
antibacterial "bamboo kun", unqualified biodegradable/eco-friendly/
chemical-free, vendor water/CO2 percentages. Owner Cristian Vergara;
not a manufacturer; no certifications claimed.

## Config slot
`site/assets/config.js` CONTACT_EMAIL stays empty until mailbox
delivery is verified; then set it AND rebuild `python3 build.py
--email domain@bamboopulp.com` so HTML/schema publish it, redeploy.

## Tests & QA
`python3 -m unittest discover -s tests` — 16/16 pass (pages, links,
placeholders, no invented commerce, greenwash-context guard, meta/
canonical, schema, FAQ match, sitemap match, no external deps, AA
contrast pairs, manifest/SW precache, JS syntax, email-withheld guard,
disclaimer/owner, robots/llms/security/CNAME).
Screenshots `qa/` at 320/360/390/768/1280 (index) + 390 (compare/faq/
inquiry) in headless Chromium — viewed, no overflow/overlap; table
scrolls inside its wrapper on mobile. Phone QA pending live deploy.

## Deploy runbook
1. GitHub repo sipuesteam/bamboopulp.com; push `repo/` tree (binaries
   as .b64, Pages workflow decodes); Pages via Actions.
2. Cloudflare free zone: apex A 185.199.108-111.153 + www CNAME
   sipuesteam.github.io, both proxied; Flexible SSL; Always Use
   HTTPS; preserve TXT google-site-verification=zXuEWSIc4OAKtSloms0skwy1fjG1Ez2I1_3uCSrI0uQ.
   Do NOT enable Pages Enforce HTTPS while Flexible.
3. Email Routing domain@ + catch-all -> owner Gmail; delivery-test
   BEFORE publishing address (then config slot + rebuild + redeploy).
4. GoDaddy NS -> Cloudflare pair via DomainAdmin agent (dry-run +
   approval record + execute + audit-verify), after site live on
   Pages/Cloudflare. Verify apex+www HTTPS in real browser.
5. Drive backup zip; classify Retain/Develop.

## Asset inventory
See ASSET-INVENTORY.md — 168 images found, 156 used (gallery + hero), 5 excluded with reasons, 7 duplicates, 3 videos retained in Drive (watermarked posters not republished), 2 unrelated PDFs excluded, 0 not recovered.
