# Wedding planner website

Astro site on Vercel. The look and words match the owner's current site. Keep it that way unless the owner asks.

- Prices and services: `src/data/services.ts`. Photos: `src/data/photos.ts`. Reviews: `src/data/testimonials.ts` (real ones only).
- Contact form: `api/contact.js`. Needs `RESEND_API_KEY` in Vercel; without it the form asks people to email instead.
- The domain has Google Workspace email. Copy the MX and TXT records into Vercel DNS before changing nameservers.
- `npm run build` makes `dist/`.
