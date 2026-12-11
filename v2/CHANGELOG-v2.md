# Two Keys v2: implementation report

Preview: https://innergclaw.github.io/two-keys/v2/
Live homepage (`/index.html`) is **unchanged**. This preview has `noindex` set so search engines skip it.

## Preserved
- Two Keys name, the crossed-keys mark (ink/light key + red key), and its two-key symbolism. The mark was redrawn as crisp SVG so it scales cleanly and can animate.
- Compact one-page homepage with anchor navigation.
- Lock / Key problem-and-solution format and the four project names from the live site.
- The two-specialty concept, now The Creative Key and The Technical Key.
- **The working inquiry path.** It still posts to the same Supabase `inquiries` table with the same publishable key and columns (`name`, `email`, `business`, `message`). The four new questions go into `message`, so no database change is needed.
- Static GitHub Pages setup: plain HTML, CSS and JS, with no build step and no framework.

## Redesigned
- Visual system: cinematic dark "night" scenes alternate with ivory editorial sheets. Bodoni Moda (display) is paired with Schibsted Grotesk (body), both self-hosted with no Google Fonts call. There's a subtle film grain on the dark sections.
- Palette (exploratory, per brief): charcoal `#191716`, ivory `#F1E9DE`, oxblood `#7E3033` (`#B6545A` on dark grounds for legibility), brass `#C49C65`.
- Hero: "Two Keys. One Door." The keys glide in from opposite sides (about 1.15s) with a brass glint where they meet. The animation doesn't block anything, stops on any click, key, scroll or touch, and is skipped entirely under reduced motion.
- Work: the circles became a 2 × 2 grid of browser-window cards (one column on mobile) at 16:10, each with a working before/after slider. It supports pointer drag, touch drag that still lets the page scroll vertically, and the keyboard (arrow keys on a range input with an `aria-valuetext` description). It starts at 50%.
- Packages, Why, Process, Inquiry, Next Steps and Footer are rebuilt with the brief's copy.

## Structural changes (all called for by the brief)
1. Our Work now sits directly under the hero.
2. The circles were replaced with the 2 × 2 slider portfolio.
3. Added "How the Door Opens", a five-step process: horizontal on wide screens, vertical on narrow ones.
4. Added "Your Next Steps" directly below the inquiry form.
5. The form went from 5 fields to the brief's 7 required fields, and the package dropdown was removed so visitors aren't forced to pick one.
6. Removed from public copy: founder names, "an OwnYourWeb studio", the "Our Partnering Services" and "Website Care" footer items, the "$99/month care" line, and "over a decade of experience".

## Added after the brief (owner request, Dec 5)
- **FAQ section** ("Questions, answered") between How the Door Opens and the inquiry form, with a FAQ link in the header and footer. It has 10 questions. Only one answer opens at a time, it works with the keyboard by default, and it includes FAQPage structured data for search.
- Every answer comes from the brief. Where the brief leaves something open (project timelines, post-launch support terms), the answer says it's set in the proposal or contract instead of promising specifics. **Partners: review the wording before launch.**
- **Phone Number field** (required, after Email): checks for at least 10 digits, with the hint "Best number for your 15-minute call." The form now has 8 fields; the brief listed 7. The phone number is added to the top of the `message` column, so the database still needs no changes.
- **Pop-up after Submit Inquiry.** After a successful send it says "Inquiry received" with the visitor's first name and the 15-minute call. If sending fails it says the inquiry didn't send and keeps every answer in the form. It closes with the button, Escape, or a click outside, then returns focus to the submit button. Validation errors still appear next to each field.

## Placeholder content still required
- **Before/after screenshots.** iMunch Café now uses real captures (current imunchcafe.com homepage vs the iMunch Official redesign, same 1440×900 desktop viewport, order popup closed on the old site; files in `v2/work/`). The other three slots still show labelled placeholder frames ("Before and after screenshots in development"). To add real ones, replace each `.ph` block inside `.layer.before` / `.layer.after` with
  `<img src="work/NAME-before.webp" alt="..." width="1600" height="1000" loading="lazy" decoding="async">`
  Use the same viewport and section of the same site for both images. The HTML has a comment showing where.
- Project statuses: iMunch "Demo / concept", Jhaus Interiors and New June "Concept / In development", 24K Catering "Demo", with a link to the existing demo.
- Service detail pages. Brand Identity, Content & Campaigns, Social Media & Digital Presence, and Email Marketing currently jump to the inquiry form and fill in the goal field. AI & Business Automation and Business Insights show "Coming soon" and don't link anywhere.
- Privacy and legal links: none exist yet, so the footer has none.

## Owner decisions blocking launch
- Final font pairing, palette, and hero animation sign-off.
- Four approved screenshot pairs, plus permission and status for each project. Also confirm the public name "Jhaus Interiors" versus "Jones Haus Interiors".
- Exact pages, revisions, content allowances and integrations per package.
- Maintenance terms and pricing (nothing published).
- Whether to add a second call to the process, and which scheduling tool to use. The success message says only that you'll reply by email; nothing is booked automatically.
- Service pages, checkout providers, and legal seller details.
- Whether "We don't sell your customer data" is accurate. It is **not** on the page.
- The consent line ("By submitting, you agree that Two Keys may use these details to respond to your inquiry.") needs owner review. So does notification routing: confirm someone is alerted when a row lands in Supabase.
- Supabase: confirm row-level security on `inquiries` allows inserts only (no public reads). This is the same setup as the live site.
- Anti-spam is a honeypot field for now. Consider adding a CAPTCHA service or a rate limit on the Supabase side.

## To launch (after sign-off)
1. Remove the `<meta name="robots" content="noindex">` line in `v2/index.html`.
2. Either move the `v2/` files to the repo root (and update the `og:image` and logo URLs), or replace the root `index.html` with a redirect to `/v2/`.

## Dec 11 — restored + new logo
- v2 is back to the Dec 5 version Nasirr picked: dark cinematic look, slider portfolio with the lock and key icons, and the in-page FAQ. The OwnYourWeb account's later v2 edits (Dec 6–8: sculpture hero, visual-reference match, scroll animation) were replaced. They're still in git history (commits 113231b, 0f6c753, 80ddca5) if anyone needs them.
- **New official logo** (gold + black keys, "Two Keys™ / Creative Web Studio"): cut out from `Primary_Logo_Transparent.png`, whose "transparent" background was really a faint white haze. It's cleaned so it sits on dark backgrounds without a halo.
  - Header and footer: the gold and black keys icon + "Two Keys™".
  - Hero: the large gold and black keys replace the old animated red and ivory mark. They rise in once on load and stay still if the visitor prefers reduced motion.
  - Inquiry pop-up: keys icon.
  - The Two Keys section: the Creative Key icon is now gold, the Technical Key black, matching the logo.
  - Favicon, Apple touch icon and social share image (`og.png`, the full logo on ivory) are all updated.
  - Files are in `v2/brand/`: `keys.webp`, `keys-sm.webp/.png`, `logo-full.webp`, `apple-touch-icon.png`.
- **Jones Haus Interiors card (Dec 11):** now a real comparison. Jones Haus had no website (Instagram and Facebook only), so the **locked** side is an honest "No website, @joneshaus_interiors" frame. The **unlocked** side is a 1440×900 screenshot of the Two Keys demo (innergclaw/ownyourweb-demos, commit bc36cd4), rendered with its real fonts. The card is renamed from "Jhaus Interiors" to **Jones Haus Interiors**, its status is **Demo**, the Lock line is updated, and a "View the demo" link is added.
- **24K Catering card (Dec 11):** now a real comparison. **Locked** side: "No website, no online menu or way to order." **Unlocked** side: a 1440×900 screenshot of the Two Keys demo (ownyourweb-demos be9d829) with its real fonts and its intro motion settled. The Lock line now begins "No website yet:". The existing "View the demo" link stays.

## Dec 11 (late morning): Alexis's revision list applied to v2

Source: her Slack note and "TwoKey Website Revision to Final Instructions (1).pdf" (Dec 11).
Design, colors, type and section placement are unchanged; only copy and alignment moved.

- Hero eyebrow: "Creative Web Studio".
- Our Work: header centred, tagline "Every lock requires a different key.", new intro.
  Her Lock/Key copy for all four projects, capability ovals (no links), UNLOCK THE DEMO links
  (iMunch → innergclaw.github.io/imunch, Jones Haus and 24K → their demos).
  New June: status "Still unlocking", COMING SOON with no link.
- The Two Keys: title, tagline and both key descriptions centred; the rule above the
  closing line is centred; the closing statement stays left on one line (desktop).
- What We Unlock: centred; tagline "Websites built to open new doors for your business.";
  "Two starting points" removed; Ongoing partnership lists per package; Key Rings card
  (blurred, Coming soon); "Every package includes" (domain setup, analytics baseline);
  closing line on one line.
- Why Two Keys: title centred in brand brass; headings bolder and body brighter for legibility.
- How the Door Opens: header centred.
- FAQ: questions moved to v2/faq.html; homepage band is now a small centred
  "Questions? Answered. / Before you open the door." with a brass FAQ button.
- Open the Door: the two sentences on separate lines.
- Your Next Steps: centred; the "Each service will get its own page" line removed.
- Section navigation: up/down buttons, bottom right, hidden at the top of the page.
- Open the Door (inquiry) background changed from charcoal to the brand red (oxblood), at the owner's request. The form card stays dark.

## Dec 11 (afternoon): v2 is now the homepage

- The v2 site now lives at the repo root (index.html, faq.html, styles.css, main.js, fonts/, work/, brand/).
  Search-engine "noindex" removed; canonical and share links point to https://twokeyswork.com/.
- The previous homepage moved, intact, to /classic/.
- /v2/ and /v2/faq.html now forward to / and /faq.html (keeping #section links).
- Custom domain twokeyswork.com: CNAME file to be added once Namecheap DNS points to GitHub Pages.
