# Two Keys v3: sculpture theme + Alexis's Dec 6 revisions

Preview: https://innergclaw.github.io/two-keys/v3/ (FAQ page: /v3/faq.html)
v2 stays untouched at /v2/ for side-by-side comparison. Both previews are `noindex`. The live homepage is unchanged.

Sources: "TwoKey Website Revision to Final Instructions.pdf" (Alexis, Dec 6) and "Two_Keys_Visual_Implementation_Handoff.html".
Where they disagreed, **the PDF won**, as the owners decided: Key Rings is added as a blurred "Coming soon" package, and the package perks are added.

## Theme (from the circled reference images)
- Dark, sculptural hero: crossed brass and oxblood keys on a stone arch, with the text left and the art bleeding off the right edge. The mobile layout stacks the art below the text.
- Square-edged buttons: oxblood primary, ivory outline secondary, brass for the FAQ button.
- Warm stone sheets alternate with dark sections: Work, Packages, Process and Next Steps are stone; Two Keys, Why, Inquiry and Footer are dark; the FAQ band is oxblood.
- Fonts are unchanged (Bodoni Moda + Schibsted Grotesk). The official crossed-keys SVG logo is unchanged.

## Circled reference sections (Dec 6, second pass)
Alexis's note says the circled visuals take priority over her earlier centering notes, so these four now follow the circled images:
- **Hero** (desktop + phone): sculpture art, text on the left, square oxblood and outline buttons.
- **Our Work:** stone background with a red fade from the hero. "Our Work" sits on the left with a brass rule and a "Four website transformations" label, and the one-line drag instruction below. Each frame has a **Before / After** bar (black / oxblood) under it, plus an italic project name with an industry label. The lock and key icons on the sliders stay.
- **The Two Keys:** one dark banner. The title and small-caps tagline sit over an oxblood sculptural sweep on the left; the two specialties sit side by side with brass icons and a brass divider.
- **What We Unlock:** the title block (eyebrow "Digital solutions for business growth") is on the left, with **three arched cards in one row**: One Key (stone), Two Keys (oxblood), and Key Rings (dark, blurred, Coming soon). Each card shows its price, one-liner and who it's for. The full build and partnership details open under "What's included". On tablet and phone the cards stack.

## PDF edits applied (sections the circles didn't override)
- **The Two Keys:** centered rule under the banner; the closing statement is left-aligned on one line (desktop).
- **Packages:** "Website packages" became "Digital solutions for business growth". "Two starting points" removed. A new "Every package includes" strip covers domain setup and the analytics baseline. Each package got "The partnership" perks rewritten in brand voice. Key Rings is blurred with Coming soon. The consultation line is one line on desktop.
- **Why Two Keys?:** brass centered title; brighter, bolder reason titles and lighter body text for readability.
- **How the Door Opens:** title and tagline centered; numbered 01–05 timeline.
- **FAQ:** moved to its own page (`faq.html`, same 10 questions and structured data). The homepage has a small centered oxblood band: "Questions? Answered." / "Before you open the door." / brass "Read the FAQ" button. The FAQ link in the nav goes to the page.
- **Open the Door:** "Tell us about your business." and "We'll help you find the right keys." now sit on separate lines. Form, phone field, validation, pop-up and database connection are unchanged.
- **Your Next Steps:** title and tagline centered; "Each service will get its own page…" removed.
- **New:** a floating up/down arrow pair (bottom right) jumps to the previous or next section. It hides "up" at the top and "down" at the bottom, and works with the keyboard.

## Artwork
- The hero (wide + phone) and the "Open the Door" doorway now use the **real Higgsfield renders**, linked directly from Higgsfield's image host. The arches on the package cards and the red sweep in The Two Keys banner are drawn in CSS.
- **Before launch:** download those three images, convert them to compressed WebP (they're large PNGs), add them to the repo and point the page at the local copies. Higgsfield links can expire and are slower to load.

## Owner decisions still open
- Approve the perk wording. AEO is spelled out as "answer engine optimization", and response times are stated as business days.
- Key Rings details stay blurred until launch.
- Screenshots for Jhaus Interiors, New June and 24K Catering, plus the public name (Jhaus vs Jones Haus).
- Whether "We don't sell your customer data" is accurate (still not on the site).
- The consent line and notification routing for inquiries (unchanged from v2).

## Dec 11 revisions (Alexis)

Source: "TwoKey Website Revision to Final Instructions (1).pdf" plus her Slack note of the
same morning, which adds material the PDF doesn't carry. Where the two disagree on the
hero, the Slack note wins — it is three minutes later. v3 already read "Creative Web Studio"
in the hero eyebrow, so that item needed no change.

### Content ported from v2
- Jones Haus Interiors and 24K Catering now use the real before/after screenshots. Both
  "locked" sides are the honest "No website" frames.
- "Jhaus" is gone; the public name is Jones Haus Interiors throughout.

### Our Work
- Header centred. "Four website transformations" → "Every lock requires a different key."
- New intro paragraph, centred under the title.
- The Lock / The Key copy replaced with Alexis's wording for all four projects.
- Capability tags added as ovals on one line per project — not links, no action.
- "View the demo" → UNLOCK THE DEMO, linked: iMunch to the live site, Jones Haus and 24K
  to their demos. New June is COMING SOON with no link and a STILL UNLOCKING status.

### Other sections
- The Two Keys: banner title, tagline and both key descriptions centred.
- What We Unlock: header and card bodies centred.
- Section navigation added — a pair of controls, fixed bottom right, that step up and down
  the page. Hidden at the top, disabled at the end, hidden for print and reduced-motion safe.

### Housekeeping
- The five hero and section images were hotlinked to a third-party CDN. They are now in
  `v3/art/` as WebP: 23 MB of PNG became 580 KB.

### Still open
- "Possibly test changing the FAQ band to red" — left oxblood for now, easy to flip.
- Brand "yellow" read as brass (#c49c65); confirm with Alexis if she means a truer yellow.
