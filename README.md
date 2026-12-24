# wottt.com.pk: live website files

This repository holds exactly what runs on **https://wottt.com.pk**: the "crowd" design
of the WOTTT Travel & Tours website (December 2026), plus the server rules and the cPanel deploy recipe.
It is a prebuilt site. There is nothing to build or install: the files are served as they are.

The editable record of this release lives in the private source repository `iftikharhg/wottt-website`, in
the `redesign-2026-12/` folder: the handoff notes (`START-HERE.md`), checksums and checks
(`maintenance/verify.mjs`, `maintenance/test-crm.mjs`), the 3D homepage source (`maintenance/airside/`) and
the 404 page builder (`404/`). Those files are deliberately not in this repository, so they never reach the
public website.

## Publishing a change

1. Edit the files here, commit and push to `main`. Never force-push: the server pulls fast-forward only.
2. In cPanel, open **Files → Git Version Control**, choose this repository's **Manage**, then the
   **Pull or Deploy** tab.
3. Click **Update from Remote** and check that the commit shown is the one you pushed.
4. Click **Deploy HEAD Commit**.
5. Open https://wottt.com.pk/ in a private window and check the pages you changed.

`.cpanel.yml` copies the listed folders and files into `public_html`. It leaves everything else there alone,
including `.well-known` (SSL renewal), `cgi-bin` and `google57c98c0c00009e17.html` (Google Search Console
verification). Do not delete those.

**A new top-level file or folder must be added to `.cpanel.yml`**, or it will never be copied to the server.
This README and `.cpanel.yml` are not copied, on purpose.

**Deploys never delete anything.** A file removed from this repository stays on the server until it is
deleted by hand in cPanel File Manager. Before deleting anything there, compare it with this repository's
file list. The leftovers of the previous site were cleaned up this way on 20 December 2026.

## What is where

| Path | What it is |
| --- | --- |
| `index.html`, `about/`, `academy/`, `contact/`, `flights-holidays/`, `privacy/`, `stories/`, `study-abroad/`, `terms/`, `umrah/`, `updates/` | The 54 pages. Each page is a folder with its own `index.html` (e.g. `study-abroad/italy/`). |
| `404.html` | The "page not found" page, in the redesign's design. Built from the Terms page by `redesign-2026-12/404/build-404.py` in the source repository; rebuild it after changing the header, footer or branch details. |
| `crowd/` | The 3D crowd and the look of every page (see "The 3D crowd" below). |
| `airside/`, `app.js`, `globe.js`, `guides.js`, `destinations.js`, `icons.js`, `resources.js`, `style.css` | The previous homepage and its compass intro. No page loads them now. Kept so that the previous version can be brought back. |
| `assets/` | Photos, flags, videos and their posters, fonts, logos, the optional music (`assets/audio/`, plays only after a click) and the scripts for the study-destination finder (`assets/js/explorer.js`) and videos (`assets/js/video.js`). |
| `crm.js`, `crm-chat.js`, `enquiries.js`, `enquiry-rules.js` | Enquiry forms and live chat (see below). |
| `packages.js`, `package-view.*` | Umrah and holiday package listings, read from the separate package service. |
| `navigation.js`, `soundtrack.js`, `edition.css`, `study-evidence.css` | The rest of the site's behaviour and styles. |
| `.htaccess` | Server rules: redirects from the previous site's addresses, the 404 page, file types, compression, caching and security headers. |
| `robots.txt`, `sitemap.xml`, `favicon.ico` | Search-engine files and the browser icon. |

## Enquiries, chat and packages

- **Enquiry forms** (on the homepage and the service, country and contact pages) show a **Review your enquiry** window. **Send
  to WOTTT** posts the enquiry to the WOTTT CRM (`crm.js`: CRM endpoint, public site id, service mapping).
  The window also offers WhatsApp and email drafts that the visitor sends from their own app.
- **Live chat**: `crm-chat.js` loads the CRM's chat button on every page, and remembers campaign tags
  (`utm_*`, `gclid`, `fbclid`, `ttclid`) for the visit so that a later enquiry carries them.
- Forms and chat work **only on wottt.com.pk and www.wottt.com.pk**. A copy opened anywhere else cannot
  send a live enquiry.
- **Never add the previous site's form handler** (`assets/js/site.js`) or a second copy of these scripts:
  two handlers would send every enquiry twice.
- **Packages** are edited in the separate package service (its `/admin` editor), not here. The site reads
  the published listings when a visitor opens the page, so package changes need no deploy.

The full field-by-field description is in `docs/crm-integration.md` in the source repository.

## The 3D crowd

Small 3D people walk into a shape: 2,500 on the homepage, one for each student WOTTT has guided, and 900 to 1,500 on other
pages. The red figure is the visitor. These are plain files that can be edited directly; there is no build step.

| File | What it does |
| --- | --- |
| `crowd/crowd.js` | The crowd itself. `DRAW` holds the drawn shapes; any word can be spelled with `word:TEXT`. |
| `crowd/home.js`, `crowd/home.css` | The homepage: which shape each section uses, the country finder, and the choices that fill in the enquiry form. |
| `crowd/page.js` | Puts one shape at the top of every other page: `<div class="cw-scene" data-crowd="cap">`. |
| `crowd/crowd.css` | Colours, type, buttons and header for every page. It loads last, over `edition.css` and `assets/css/`. |
| `crowd/world.js` | The world map and the routes from Lahore. |
| `crowd/three.min.js` | three.js r158 (MIT licence), the 3D library. |

- Homepage country facts are in `COUNTRIES` at the top of `home.js`. Update them together with the country pages.
- The Kaaba appears only in the Umrah scene, with the figures circling it slowly. Keep other effects away from it.
- Visitors who ask for reduced motion see the finished shapes without walking. Browsers without 3D, and visitors who switch on
  data saving, get the same pages without the 3D files. Slow phones first get a softer picture, then no walking.
- After changing a file in `crowd/`, replace `crowd1` everywhere (pages, `home.js`, `page.js`) with a new word.

## AI bots

`robots.txt` asks bots that collect pages for AI training or AI indexing to stay away, and `.htaccess` answers the same
bots with a short "403 Forbidden". Keep the two lists the same. Do not add `facebookexternalhit` or `WhatsApp` (link
previews), `meta-externalads` (ad checks), Googlebot, Bingbot or OAI-SearchBot (ChatGPT search). A bot that hides its
name is not caught by this; that needs a limit on requests per visitor at the hosting company or a service in front.

## Visitor statistics

`assets/js/stats.js` connects Google Analytics 4. It does nothing until `ID` at the top holds the Measurement ID (`G-...`).

**Before setting the ID**, put the statistics wording back on the Privacy page: it is in commit `3a1c41d` (`privacy/index.html`: the
"Cookies and analytics" text, the "Turn off" button, the Google line and the date). Until then the page says that no analytics is used.

- Counted: page views, each part of the homepage a visitor reaches (`scene_study`, `scene_consult` and so on), `contact_click` (WhatsApp,
  phone, email, chat) and `lead_submitted` (sent by `enquiries.js` after the CRM accepts an enquiry).
- The WhatsApp and email drafts of an enquiry carry the client's details in the link, so the script hides those clicks from
  Google. Keep "Outbound clicks" and "Form interactions" off in the Google Analytics stream settings as well.
- Devices on a European time zone are asked first. Elsewhere it is on, with a notice and a "Turn off" button; the same
  switch is on the Privacy page (`data-stats-choice`). Change the Privacy page if any of this changes.

## Google reviews

"Read Google reviews" on the homepage and the Stories page opens the WOTTT listing that holds the reviews, by its Google
place ID (`query_place_id=ChIJjbicghOph0oREWbFmgOTUEU`). If the listings are merged or replaced, change the ID in
`index.html` and `stories/index.html`. The DHA office listing is `ChIJkd4zfRMFGTkRlrv_jQ5hrUQ`.

## Logo and brand colours (December 2026)

| Colour | Code | Used for |
| --- | --- | --- |
| Navy | `#012647` | Headings, large areas, buttons |
| Red | `#E8050C` | One thing to notice: the red "You" figure |
| Sky blue | `#0291EA` | Small touches |
| Deeper sky blue | `#0269AB`, `#0270B8` | Links |
| White | `#FFFFFF` | Background |

- The main colours are named at the top of `edition.css`; some shades are written directly in the other `.css` files.
- `assets/wottt-halo.svg#day` is the navy logo for the white header. On navy areas (footer, the homepage's Umrah scene) use
  `assets/wottt-halo.svg`, or `#compact` without the small tagline. `assets/wottt-logo.webp` is the same logo in navy on
  white, for search engines and light backgrounds. The wolf badge is `favicon.ico` and the icons in `assets/img/brand/`.
- After changing a `.css` file or an icon, change `brand20261224` in the pages to a new word, so that browsers
  fetch the new version instead of a saved copy.

## Rolling back

Commit `9927362` is the last version of the previous site; `861f713` is the first redesign release.
Commit `357b2f4` is the last version before the new logo and brand colours (`01a8d01`).
Commit `2a25835` is the last version before the compass opening of the 3D intro.
Commit `89d14bf` is the last version with the compass intro and the 3D service menu, before the crowd design.
To undo a bad change, make a new commit that reverses it (`git revert <commit>`), push, and deploy as above.
Never rewrite history. Because deploys don't delete, files added by the reverted change stay on the server
until removed by hand.
