# TEDxKI website – redesign 2027

Static site (`index.html`, `style.css`, `script.js`) for GitHub Pages. Everything the site needs is in this folder; upload all of it, including the `fonts/`, `images/team/` and `videos/` folders.

**Legend:** `[x]` done · `[ ]` not done yet (the reason is on the same line)

---

## General

- [x] Text style with more personality: large two-line headings (light first line, bold indented second line, red full stop)
- [x] Minimalistic buttons: no double margin, arrow at the end
- [x] Sharp corners everywhere (buttons, cards, fields, photos, icons): every `border-radius` in `style.css` is `0`
- [x] One typeface, **Inter Tight**, stored in the repo (`fonts/`), no Google Fonts link needed
  - [x] 200 ExtraLight: "One community.", PARADOX
  - [x] 300 Light: first line of each heading, "Ideas change"
  - [x] 400–500: body text and number labels
  - [x] 600–700: navigation, buttons, small labels, card titles
  - [x] 800 ExtraBold: second line of each heading, big numbers
  - [x] 900 Black: "Many perspectives."
- [x] Menu links (Home, Events, Team, Sponsors, Contact) centred in the header on desktop and tablet
- [x] Favicon (`images/favicon/favicon.webp`)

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
   - [x] Aula Medica outline from the design team (`images/aula-medica.svg`)
5. Events
   - [x] Next event block: PARADOX, 17 April 2027, venue, countdown in days, "Notify me for tickets" and "Apply to speak"
   - [x] PARADOX poster (same image as on the Events page)
   - [x] Latest event block: Momentum with the new text, 6 speakers (performances will be added if their names and YouTube links turn up)
   - [x] Momentum poster (same image as on the Events page)
6. "Help us bring the next stage to life."
   - [x] More sections: 01 Volunteer, 02 Apply to speak, 03 Become a sponsor, 04 Meet the team
   - [x] Deeper red (`--color-red-deep`) with white text, because the bright red was too strong for such a big area. The Team page's "Want to join the team." band uses the same red
7. Partners
   - [x] Partners section at the end of Home: scrolling grey logos of our real 2026 partners
8. Footer
   - [x] Dark footer with the TEDx note, links (TEDxKI / Get involved / Contact) and round social icons
   - [x] New newsletter title instead of "Stay in the loop": **"Hear it first."**
   - [x] Newsletter sign-up with email confirmation (double opt-in); confirmed subscribers go to a Resend list
   - [x] One-time setup in Resend and Cloudflare done (see "Newsletter")

## Events page

- [x] Real event poster in the header of each year (Paradox, Momentum, Unwritten Letters, Lights Out, Butterfly Effect, CTRL+R, Mirage to Oasis), from the design team's Drive folder
- [x] Short poster animation for every year (2.6 s, silent, once per visit), made from the poster and inspired by that year's intro; it ends on the poster, which then stays still. Turned off for people who reduce motion
  - 2027 PARADOX: the two halves slide in from opposite sides and lock together
  - 2026 Momentum: the poster ripples out from the pendulum ball
  - 2025 Unwritten Letters: written on line by line
  - 2024 Lights Out: flickers on like a stage light
  - 2023 The Butterfly Effect: starts close on the butterfly and pulls back
  - 2022 CTRL+R: glitches like a screen refresh, then snaps clean
  - 2021 From Mirage to Oasis: fades in through a heat-haze shimmer
- [x] Date and venue moved up, centred with the paragraph
- [x] Performers corrected: none listed for 2026 (no names or video links found, not on Contentful either), Xinhe Xiang removed from 2021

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
- [x] "Our partners in 2026." with the 9 partners from the sponsor strip on tedxki.com: Eucerin, The Humble Co., Takeda, Sarem Consulting, Hemköp, Vitamin Well, Great Earth, RE:DO, Uniqorna
- [x] Partners that were wrong (KI, Pixelgen, Naprapathögskolan, Nick's, Dig, Pureness) removed
- [ ] Website link for Sarem Consulting: saremconsulting.com shows a Wix "domain not connected" error, so the logo has no link for now (add it in `SPONSOR_YEARS` when their site works)
- [ ] Uniqorna logo with a transparent background (the one we have is a black square)

## Contact page

- [x] Text style matches the other pages
- [x] Separate forms that go to the right team: Contact us (general question → executive, tickets and event day → logistics, press, media and social → marketing), Apply to speak → speaker team, Become a sponsor → finance team
- [ ] Marketing has no inbox set yet (`TO_MARKETING` in the Worker), so press messages go to the `TO_EMAIL` inbox until it is added

## Checked

- [x] No errors and no sideways scrolling on desktop (1280 px), tablet (768 px) and phone (390 px), Chrome
- [x] Forms, newsletter, carousel, volunteer pop-up and links tested
- [x] Newsletter on the live site: sign-up, confirmation email and "Confirm subscription" work (Gmail address added to the list)
- [ ] Newsletter: test broadcast arrives, and after unsubscribing a second broadcast does not (test in progress)
- [ ] Proton Mail sign-up: the first try failed before the setup was done; sign up again to check
- [x] Works with "reduce motion" turned on (animations stop, everything still readable)
- [ ] Check once on an iPhone / Safari (could not be tested here)

---

## Where to change things

| What | Where |
| --- | --- |
| Intro video | replace `videos/homepage_video.mp4`, or change the `<source src="…">` inside `intro__video` in `index.html` |
| Event posters | `images/posters/` (800 × 1000 WebP); set `poster:` on the year in `EVENTS` in `script.js`. Home uses `paradox.webp` and `momentum.webp` in `index.html` |
| Year intro animation | made from the posters by `bash tools/make-intros.sh` (needs ffmpeg) → `videos/intros/<year>.mp4`; run it again after changing a poster. Each year's `intro:` line in `EVENTS` switches it on; remove the line to show only the poster |
| Team group photo per year | `script.js`, in `TEAMS` add `photo: 'images/team/team-2025.webp'` to that year |
| Next event date / countdown | `index.html` (`data-countdown="2027-04-17"` and the facts) and the 2027 entry in `EVENTS` in `script.js` |
| Volunteer form link | `script.js`, `VOLUNTEERING.formUrl`; when it is set, all volunteer buttons go to the form |
| Partners | `script.js`, `SPONSOR_YEARS`; logos in `images/sponsors/` |
| Newsletter / contact form Worker | `worker/worker.js` (copy of the Cloudflare Worker; paste it into Cloudflare after changing it) |
| After every change | change the `?v=…` value (now `2026-12-29-7`) on the CSS and JS links in `index.html` so browsers load the new files |

## Newsletter

Sign-ups use double opt-in: the form sends the address to the Cloudflare Worker (`worker/worker.js`), the Worker emails a "Confirm my subscription" link, and only after the person clicks **Confirm subscription** on that page are they added to the Resend list. Unconfirmed addresses are never stored.

**Setup (done December 2026).** The list is the Resend segment **"TEDxKI newsletter"**. Kept here in case it has to be redone:

1. Resend > Audience > Segments: create the segment and copy its ID.
2. Resend > API keys: the key the Worker uses must have **Full access** (a "Sending access" key cannot add contacts).
3. Cloudflare > Workers & Pages > tedxki-forms > Settings > Variables and Secrets: set the values in the table below.
4. Paste `worker/worker.js` into the Worker editor and deploy, **before** pushing the website.
5. Test: sign up with your own address, confirm, and check you appear in the segment.

Still to do: old sign-ups that arrived as "Newsletter signup from …" emails in the inbox: put them in a CSV and import them into the segment (Resend > Audience > Add contacts).

**Worker settings** (Cloudflare > tedxki-forms > Settings > Variables and Secrets):

| Name | Type | What it is |
| --- | --- | --- |
| `ALLOWED_ORIGINS` | Variable | sites allowed to send forms, comma separated; the first one is linked from the newsletter pages |
| `FROM_EMAIL` | Variable | sender of all emails, on the verified domain |
| `TO_EMAIL` | Variable | fallback inbox for any team without its own |
| `TO_EXECUTIVE`, `TO_SPEAKER`, `TO_FINANCE`, `TO_LOGISTICS` | Variable | inbox per team (`TO_MARKETING` not set yet) |
| `RESEND_SEGMENT_ID` | Variable | ID of the "TEDxKI newsletter" segment |
| `RESEND_API_KEY` | **Secret** | Resend key with Full access |
| `TURNSTILE_SECRET` | **Secret** | spam check key |
| `NEWSLETTER_SECRET` | **Secret** | signs confirmation links; never change it, or links already sent stop working |

Keys must be **Secret**, not Variable, so they are hidden in the dashboard. A Variable cannot be switched to Secret: delete it and add it again with the same name, in one go (forms stop working in between). Never paste or screenshot a key anywhere; if one is seen, make a new key in Resend, put it in Cloudflare, then delete the old one.

**Sending a newsletter:** Resend > Broadcasts, pick the segment. **Always add the "Unsubscribe Footer" block** (or a link to `{{{RESEND_UNSUBSCRIBE_URL}}}`) before sending: Resend does not add it by itself. With it, each reader gets their own unsubscribe link; Resend shows the unsubscribe page and stops sending to them. Without it there is no way to unsubscribe, which is not allowed for newsletters. Check the segment before sending: a broadcast goes to everyone in it.

**Known limit:** someone who unsubscribed and signs up again on the website stays unsubscribed. Open their contact in Resend > Audience and turn "Unsubscribed" off by hand.

## Later

- Move all photos from Contentful into the repo (about 190 photos), so the site depends on nothing outside it.
