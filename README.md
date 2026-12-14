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
| Date, venue, registration form link and deadlines, keynote speaker, HAMR and Winterfest dates, email | `src/data/site.ts` |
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

The venue photos and campus map (`public/media/venue/`) come from the University of Rochester: the Morey 321 view
is taken from the 360° panorama on the room's
[Event and Classroom Management page](https://www.rochester.edu/college/ecm/ems-support/morey-321.html), the
atrium photo from the [Rettner Hall site](https://www.rochester.edu/college/rettnerhall/facilities/atrium.html),
and the map from the [printable River Campus map](https://www.rochester.edu/maps/printable_maps/URmaps_RC.pdf).

The attraction photos on the Travel page (`public/media/explore/`) are from Wikimedia Commons, cropped and resized:

| File | Commons title | Author | License |
| --- | --- | --- | --- |
| `eastman-museum.jpg` | George Eastman House Museum by Carol M. Highsmith 2018 | Carol M. Highsmith | Public domain |
| `strong.jpg` | Strong National Museum of Play | Ruhrfisch | CC BY-SA 4.0 |
| `rmsc.jpg` | Rochester Museum & Science Center, NY | Kenneth C. Zirkel | CC BY 4.0 |
| `eastman-theatre.jpg` | Rochester Eastman Theatre - Exterior | Matthew D. Wilson (LtPowers) | CC BY-SA 2.5 |
| `niagara-falls.jpg` | Ice flows on the Niagara River and Niagara Falls | Gogerr | CC BY-SA 4.0 |
| `letchworth.jpg` | Letchworth State Park - 20191006 - 02 - Middle Falls | Andre Carrotflower | CC BY-SA 4.0 |
