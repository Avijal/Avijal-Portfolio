# Avijal Lakhera — interactive portfolio

Original dark/orange portfolio inspired by the reference screenshot, using Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis and Resend. No copied site code or visual assets. The five provided avatar images are included as compressed WebP files. Some generated angles retain minor facial-hair differences; the source artwork was not redrawn.

## Run locally

1. Install Node.js 20+ (22 LTS recommended).
2. Extract the ZIP, open the extracted folder containing `package.json` in VS Code and open its terminal.
3. Run `npm install`, then `npm run dev`.
4. Open http://localhost:3000 in Chrome. Keep the terminal running. `Ctrl+C` stops the server.
5. Optional checks: `npm run typecheck`, `npm run build`, then `npm start` for a production preview.

Dependency versions use semver ranges; the first `npm install` generates a lockfile. Commit that lockfile. This project was authored in an offline environment; npm installation, Next.js build, browser interaction and email delivery have not been executed. Check them locally before deployment.

## Personalise

All profile and project content is in `data/portfolio.ts`. Interface labels also occur in components (e.g. form fields, accessibility labels and diagram steps). Replace `public/resume.pdf` and `public/og.png` before publication. `public/avatar/front.webp`, `left.webp`, `right.webp`, `up.webp`, `down.webp` are included. The stats are counts of selected portfolio entries and core languages, not competition results. Replace with verified competitive-programming metrics if desired. No fabricated rating data is shown. RailMentes, Drishti and driver detection use synthetic interactive examples; Taxi-v3 trains a small local Q-learning grid-world. None of these are the original deployed applications. The avatar has pointer, touch, scroll and manual pose controls. No personal phone number is published.

## Contact delivery

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` to your own Resend API key, `CONTACT_FROM` to an approved sender address on a verified domain, and `CONTACT_TO` to the professional inbox you control. Set `NEXT_PUBLIC_SITE_URL` to your deployed origin. Never put the secret key in a `NEXT_PUBLIC_` variable or commit `.env.local`. Restart the local server after changing variables. Submit a real test message and check the receiving inbox. Without credentials the form returns an explicit unavailable error, never a false success. The API has validation, a honeypot and best-effort per-instance throttling; for production add distributed rate limiting and anti-spam protection. If you are not ready to collect visitors’ data, disable the form or remove it before publishing.

## Deploy to Vercel

1. Create a GitHub repository. Upload the contents of this folder (not `node_modules` or `.env.local`). Or use `git init`, `git add .`, `git commit -m "Initial portfolio"`, then add your new repository's remote and push.
2. In Vercel, add/import a project from the repository. Framework preset: Next.js. Root directory: the directory containing `package.json`. Keep the default install and build commands.
3. In the project's Environment Variables, add the three Resend values and `NEXT_PUBLIC_SITE_URL` (your final deployed origin, e.g. https://your-project.vercel.app). If needed add the URL after the first deployment and redeploy.
4. Deploy. Open the resulting Vercel URL and test the mobile navigation, theme, keyboard access, all project links, the email form and resume download. Do not add to LinkedIn until content is reviewed and deployment passes checks. Vercel UI labels may differ.

## TODO checklist

- [ ] Verify name/education, internship roles/dates, project descriptions and skills. Add graduation year and substantiated internship/achievement metrics.
- [ ] LeetCode and GitHub are linked. Add genuine LeetCode rating and rating history if desired.
- [ ] Add competition achievements or solved counts only if verified. Replace the four counters if desired.
- [ ] Add the Drishti repository link, and live demo URLs for each launched project. Empty links are shown as pending, not clickable.
- [ ] Add blog entries if available (the notes section is hidden when empty).
- [ ] Confirm the professional email is appropriate for public sharing; do not publish private contact information.
- [ ] Replace the two placeholder files. Set site URL; configure Resend; add production abuse protection and test actual mail delivery.
- [ ] Install dependencies, run typecheck/build and test Chrome/mobile, reduced-motion settings, keyboard controls, and all external links.

## Structure

```
app/                       App Router routes and global design system
  api/contact/route.ts      Server-only form handler
  globals.css               Responsive styling, light/dark themes
  layout.tsx                HTML layout and metadata
  page.tsx                  Main route
components/
  Portfolio.tsx             Sections and navigation
  Interactions.tsx          Avatar, cord, counters, carousels, cursor, scroll
  ProjectVisual.tsx         Clickable illustrative workflows
  Contact.tsx               Contact form and clipboard
 data/portfolio.ts          Central editable portfolio content
 public/avatar/             Five supplied poses, WebP
 public/resume.pdf          Replace me
 public/og.png              Replace me
```
