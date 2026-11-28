# Production release checklist

Run on nexbridge-v2 before merging:

- npm ci; npm audit; npm run build; npm run lint.
- Start production server with npm run start. Check all nine public pages, robots.txt, sitemap.xml and a nonexistent URL.
- Inspect canonical URL and unique title/description on each public page.
- Check desktop and mobile navigation, keyboard focus, slideshow pause and reduced-motion settings, email enquiry links and copy email.
- Run Lighthouse on homepage, AI and contact pages on mobile and desktop; record actual scores and Core Web Vitals estimates. Do not infer scores from build output.
- Confirm preview deployment succeeds and is not indexed; verify production HTTPS and response headers.
- Confirm external image availability and usage rights; consider approved local image copies for a later measured optimisation.
- Confirm privacy notice and company details with owner. Merge only after approval.
