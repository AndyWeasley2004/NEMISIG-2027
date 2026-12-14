# NEMISIG 2027

Website for NEMISIG 2027 · Friday, February 5, 2027 · University of Rochester.

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

## Run locally

Requires Node.js 20.3 or newer.

```sh
npm install
npm run dev       # http://localhost:4321/NEMISIG-2027/
npm run build     # output in dist/
```

## Updating content

| What | Where |
|---|---|
| Date, venue, registration form link, abstract deadlines, keynote speaker, HAMR and Winterfest dates, email | `src/data/site.ts` |
| Program / schedule | `src/data/schedule.ts` |
| Sponsors (logos go in `public/sponsors/`) | `src/data/sponsors.ts` |
| Participating institutions | `src/data/participants.ts` |
| Page text | `src/pages/*.astro` |
| Colors and fonts | `src/styles/global.css` |

Values left as `''` in `site.ts` show a "to be announced" note on the site.

## Deployment

Every push to `main` builds and deploys the site via `.github/workflows/deploy.yml`
(enable it once under **Settings → Pages → Source: GitHub Actions**).

To move from the demo URL to `2027.nemisig.net`, follow the note in `astro.config.mjs`.

## Credits

The campus video on the home page is cut from the University of Rochester's official River Campus drone footage
(Signature Materials Hub, linked from https://brand.rochester.edu/templates-and-resources/), which the University
approves for use on websites without further review. Three shots (0:00, 0:46, and 1:53 in the source file) are
scaled from 4K to 1080p, joined with one-second dissolves into a 13.6-second seamless loop, and encoded as AV1,
HEVC, and H.264 (the browser picks the best one).

The photos in the "Past photos" section (`public/media/2017/`) are also from the NEMISIG 2017 website, resized to
1200 px wide. To change them, edit the `photos` list at the top of `src/pages/index.astro`.
