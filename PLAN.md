# NEMISIG 2027 — Website Plan

**Event:** NEMISIG 2027 · Friday, February 5, 2027 · University of Rochester, Rochester, NY
**URL:** `https://2027.nemisig.net` (GitHub Pages, repo `nemisig/nemisig2027`)
**Stack:** Astro (static) · Astro pages + small TypeScript data files · plain CSS · GitHub Actions deploy
**Registration:** Google Form (see `GOOGLE_FORM.md`) · **Contact:** `nemisig@googlegroups.com`

---

## 1. Site map

The top bar links to separate pages. Registration is a single **Register for free** button on the home page, linking straight to the Google Form.

```
HOME   ABOUT   SCHEDULE   HAMR   TRAVEL   CONTACT
```

| Page | Path | Purpose |
|---|---|---|
| Home | `/` | Welcome, key facts, program overview, keynote, participants, sponsors, and the register button |
| About | `/about/` | Short description, how to take part, verified list of past workshops |
| Schedule | `/schedule/` | Tentative program for Feb 5, plus a pointer to HAMR |
| HAMR | `/hamr/` | The hackathon held alongside NEMISIG (dates TBD) |
| Travel | `/travel/` | Getting to Rochester and to campus, parking, hotels, local tips |
| Contact | `/contact/` | Mailing-list email and how to join the group |

> Note: sections 2–4 below are the original plan. The site has since changed as described above; the code is the source of truth.

## 2. Page content

### Home
- **Opening section:** "NEMISIG 2027", "Friday, February 5, 2027 · University of Rochester, Rochester, NY", a one-sentence description, and two buttons: **Register (free)** and **View schedule**.
- **Key dates** (3–4 small cards): registration deadline, poster/talk interest deadline, NEMIJam (evening), workshop day.
- **Short welcome** (2–3 sentences, friendly tone) with a link to About.
- **Hosted by:** the University of Rochester [Audio Information Research (AIR) Lab](https://labsites.rochester.edu/air/), plus a sponsor logo row (shown only when `sponsors.ts` has entries).

### About
- **What is NEMISIG:** an informal yearly meeting for Music Information Retrieval researchers in the Northeastern US and Eastern Canada. It's free, open to every career stage, and often works as a friendly checkpoint a few months before the ISMIR deadline.
- **What to expect:** lab overview talks, a keynote, a poster session, breakout discussions, and NEMIJam, an informal evening jam session.
- **How to take part:** present a poster, give a short lab overview, suggest a breakout topic, or bring an instrument to NEMIJam. Everything is done through the registration form.
- **Past workshops:** a list from 2008 to 2024 with links, reused from `nemisig.net` (2017 was also at Rochester, which is worth a short note).

### Schedule
- Generated from `src/data/schedule.ts`, one timeline per day:
  - Thursday, Feb 4 (evening, optional): NEMIJam, if it is held
  - Friday, Feb 5: check-in → welcome → lab talks → keynote → lunch → posters → breakouts → closing
- Each item has a time, a title, and optionally a room, speaker and link.
- Until the program is final, the page shows: "The full program will be posted in January. Times below are tentative."

### Travel
Updated from the 2017 site (every fact must be re-checked; see §6):
- **Getting to Rochester:** Greater Rochester International Airport (ROC); rental cars and taxis at the airport; Amtrak Rochester Station; intercity buses.
- **Getting to campus:** River Campus address, the College Town shuttle (if it still runs), RTS city buses.
- **Parking:** visitor parking information with a link to UR Parking's official visitor page (no hard-coded prices).
- **Where to stay:** hotels from 2017 (Hilton Garden Inn University & Medical Center, Staybridge Suites Rochester University, Hyatt Regency, etc.), giving names and links but **no prices** because prices go out of date.
- **Winter tip:** "Rochester in early February is usually cold and snowy — please pack warm layers and allow extra travel time."
- **Explore Rochester** (short, optional): George Eastman Museum, The Strong National Museum of Play, Highland Park.
- Link to the official campus map rather than the old 2017 map image.

### Register
- Short, warm text: "Registration is free, but please register by **[deadline]** so we can plan food, coffee, and space for everyone."
- What the form asks (a single line), and a note that responses can be edited later.
- A large **Open registration form** button that opens the Google Form in a new tab.
- A secondary note: "Questions? Contact us."

### Contact
- "We'd love to hear from you." → email `nemisig@googlegroups.com`, link to join the Google Group.
- Note: "This is a low-traffic mailing list for the NEMISIG community."
- No contact form, so there's no backend.

## 3. Design direction

Inspired by 2017 (uppercase top nav, register button in the header, photos of campus and people), modernized, and kept professional:

- **Layout:** centered content column (~72ch for text, wider for cards), plenty of white space, responsive down to phone width, with a hamburger menu on small screens.
- **Color:** white/off-white background, dark text, one accent color in University of Rochester blue for buttons and links, and a neutral gray for secondary text. AA contrast or better.
- **Type:** one clean sans-serif (e.g. Inter or Source Sans 3 from Google Fonts); uppercase, letter-spaced nav labels as a nod to 2017.
- **Components:** cards (key dates, hotels), a timeline (schedule), buttons (primary/secondary). Nothing else.
- **Not used:** animations, parallax, carousels, dark-pattern popups.
- **Accessibility:** semantic HTML, a visible keyboard focus style, alt text on all images, and the current page marked in the nav.

## 4. Project structure

```
nemisig2027/
├── astro.config.mjs          # site: https://2027.nemisig.net
├── package.json
├── public/
│   ├── CNAME                 # 2027.nemisig.net
│   └── images/               # logo, campus photos, sponsor logos
├── src/
│   ├── data/
│   │   ├── site.ts           # event name, date, venue, form URL, deadline, email
│   │   ├── schedule.ts       # program items
│   │   └── sponsors.ts       # name, logo, url
│   ├── layouts/Base.astro    # <head>, top bar, footer
│   ├── components/           # Nav, Button, Timeline, Card
│   ├── pages/                # index, about, schedule, travel, register, contact (.astro / .md)
│   └── styles/global.css     # CSS variables + base styles
└── .github/workflows/deploy.yml
```

`site.ts` holds every value organizers are likely to change (form link, deadlines, dates), so updating one of them means editing one line in one file.

## 5. Deployment

1. Create the repo `nemisig/nemisig2027` (requires access to the nemisig GitHub org).
2. Set Settings → Pages → Source to **GitHub Actions**; the workflow uses the official `withastro/action`.
3. Add a DNS record `2027.nemisig.net` → `nemisig.github.io` (CNAME), set by whoever manages `nemisig.net`.
4. Update `nemisig.net` (the `nemisig-home` repo) to list 2027 under "Upcoming Workshop".

## 6. Open items / to verify before launch

| Item | Status |
|---|---|
| Registration deadline | Not set for now (left empty in `site.ts`; the site hides it) |
| Poster/lab-talk interest deadline | Not set for now |
| Building and rooms on River Campus | TBD |
| NEMIJam time and place | Confirmed it will happen; time and place TBD |
| Keynote speaker | TBD |
| Sponsors / logos | TBD |
| Google Form URL | Pending (you will create it) |
| Hotels still open; shuttle still running; parking procedure | Verify (2017 information) |
| Access to the GitHub org and `nemisig.net` DNS | Later; demo is deployed from a personal GitHub account for now |

## 7. Build steps

1. Scaffold Astro and the base layout with nav and footer → verify: `npm run build` passes and all 6 pages render.
2. Add `site.ts`, `schedule.ts` and `sponsors.ts`, and render them → verify: changing a value updates the page.
3. Write the page content (placeholders clearly marked `TBD`) → verify: no broken links.
4. Responsive and accessibility pass → verify: checked at 375px and desktop width; keyboard navigation works.
5. Deploy workflow and CNAME → verify: the site is live at `2027.nemisig.net`.
