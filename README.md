# TEDxKI website – redesign 2027

Static site (`index.html`, `style.css`, `script.js`) for GitHub Pages. Everything the site needs is in this folder; upload all of it, including the `fonts/`, `images/team/` and `videos/` folders.

**Legend:** `[x]` done · `[ ]` not done yet (the reason is on the same line)

---

## General

- [x] Text style with more personality: large two-line headings (light first line, bold indented second line, red full stop)
- [x] Minimalistic buttons: pill shape, no double margin, round arrow at the end
- [x] One typeface, **Inter Tight**, stored in the repo (`fonts/`), no Google Fonts link needed
  - [x] 200 ExtraLight: "One community.", PARADOX
  - [x] 300 Light: first line of each heading, "Ideas change"
  - [x] 400–500: body text and number labels
  - [x] 600–700: navigation, buttons, small labels, card titles
  - [x] 800 ExtraBold: second line of each heading, big numbers
  - [x] 900 Black: "Many perspectives."

## Home page

1. Intro
   - [x] Scroll intro kept as it was
   - [x] Video as background
   - [x] Video file is in the repo: `videos/homepage_video.mp4` (1080p, no sound, 61 s, 12.5 MB), no longer loaded from Contentful
   - [x] Grid of photos (mosaic) removed
   - [x] Cleaner buttons
2. About
   - [x] Title changed to "A stage for ideas at Karolinska Institutet."
   - [x] Text "Refined 2"
   - [x] Sliding photo carousel under the section
3. "x = independently organized TED event"
   - [x] Removed from Home and moved to the footer
4. Banner "One community. Many perspectives."
   - [x] Lines slide in from the sides while scrolling (like "Why Choose Stockholm")
   - [x] Numbers on black with white text, counting up fast from 0
   - [x] Aula Medica line drawing
5. Events
   - [x] Next event block: PARADOX, 17 April 2027, venue, countdown in days, "Notify me for tickets" and "Apply to speak"
   - [ ] PARADOX image from Canva (a drawing of an impossible triangle is in place until we get the file)
   - [x] Latest event block: Momentum with the new text, 6 speakers / 1 venue (no performers in 2026)
   - [ ] Newton's cradle image from Canva (an animated cradle drawing is in place until we get the file)
6. "Help us bring the next stage to life."
   - [x] More sections: 01 Volunteer, 02 Apply to speak, 03 Become a sponsor, 04 Meet the team
7. Partners
   - [x] Partners section at the end of Home: scrolling grey logos of our real 2026 partners
8. Footer
   - [x] Dark footer with the TEDx note, links (TEDxKI / Get involved / Contact) and round social icons
   - [x] New newsletter title instead of "Stay in the loop": **"Hear it first."**
   - [x] Newsletter sign-up form works: each sign-up arrives as an email to the executive inbox
   - [ ] A real mailing list to send newsletters from (later, see "Newsletter, next step")

## Events page

- [x] Poster drawing in the header of each year (Paradox, Momentum, Unwritten Letters, Lights Out, Butterfly Effect, CTRL+R, Mirage to Oasis)
- [x] Date and venue moved up, centred with the paragraph

## Team page

1. Header
   - [x] Header with the team group photo and "The people behind TEDxKI."
   - [x] Year tabs in the header; the photo changes with the year
   - [x] Group photo for 2026 (from the old site)
   - [ ] Group photos for 2025, 2024 and 2023 (send them and they go in `images/team/`)
   - [x] Background is no longer all black: the teams are on a light section
   - [x] New intro text ("Refined")
2. Ending
   - [x] Red "Want to join the team." band with "Follow us for the call"

## Sponsors page

- [x] Minimal header without animation (dim stage photo, "Made possible by our partners.")
- [x] Phone animation replaced by a simple carousel, one sponsor at a time, moved up under the header
- [x] Brochure values: Visibility, Impact, Networking
- [x] Tiers in the same text style, Silver first and Platinum last
- [x] "Our partners in 2026." with only the 10 real partners from our website (not the Contentful ones)

## Contact page

- [x] Text style matches the other pages
- [x] Separate forms that go to the right team: Contact us (general question → executive, tickets and event day → logistics, press → executive for now), Apply to speak → speaker team, Become a sponsor → finance team

## Checked

- [x] No errors and no sideways scrolling on desktop (1280 px), tablet (768 px) and phone (390 px), Chrome
- [x] Forms, newsletter, carousel, volunteer pop-up and links tested
- [x] Works with "reduce motion" turned on (animations stop, everything still readable)
- [ ] Check once on an iPhone / Safari (could not be tested here)

---

## Where to change things

| What | Where |
| --- | --- |
| Intro video | replace `videos/homepage_video.mp4`, or change the `<source src="…">` inside `intro__video` in `index.html` |
| PARADOX image | `index.html`, replace `<div class="next__art" data-art="paradox"></div>` with `<img src="images/paradox.webp" alt="">` |
| Momentum image | `index.html`, replace `<div class="latest__art" data-art="cradle"></div>` with `<img src="images/momentum.webp" alt="">` |
| Team group photo per year | `script.js`, in `TEAMS` add `photo: 'images/team/team-2025.webp'` to that year |
| Next event date / countdown | `index.html` (`data-countdown="2027-04-17"` and the facts) and the 2027 entry in `EVENTS` in `script.js` |
| Volunteer form link | `script.js`, `VOLUNTEERING.formUrl`; when it is set, all volunteer buttons go to the form |
| Partners | `script.js`, `SPONSOR_YEARS`; logos in `images/sponsors/` |
| Newsletter inbox | `script.js`, `NEWSLETTER.team` |
| After every change | bump `?v=2026-12-28` on the CSS and JS links in `index.html` so browsers load the new files |

## Newsletter, next step (later)

Right now a sign-up sends an email ("Newsletter signup from …") to the executive inbox through the same Cloudflare Worker as the contact forms. Nothing in Cloudflare needed to change.

To get a real list we can send newsletters from:

- **Resend** (we already use it for the forms): keep the addresses in a Resend audience and send newsletters from there. Needs a small change to the Worker.
- **Daniel's tool from last year**, if it still exists: connect the form to it instead.

## Later

- Move all photos from Contentful into the repo (about 190 photos), so the site depends on nothing outside it.
