# wottt.com.pk: live website files

This repository holds exactly what runs on **https://wottt.com.pk**: the December 2026 redesign
(CRM edition) of the WOTTT Travel & Tours website, plus the server rules and the cPanel deploy recipe.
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
| `airside/` | The 3D homepage tour (built from `maintenance/airside/` in the source repository). The still version is at `/?motion=off`. |
| `assets/` | Photos, flags, videos and their posters, fonts, logos, the optional music (`assets/audio/`, plays only after a click) and the scripts for the study-destination finder (`assets/js/explorer.js`) and videos (`assets/js/video.js`). |
| `crm.js`, `crm-chat.js`, `enquiries.js`, `enquiry-rules.js` | Enquiry forms and live chat (see below). |
| `packages.js`, `package-view.*` | Umrah and holiday package listings, read from the separate package service. |
| `app.js`, `navigation.js`, other `*.js` / `*.css` | The rest of the site's behaviour and styles. |
| `.htaccess` | Server rules: redirects from the previous site's addresses, the 404 page, file types, compression, caching and security headers. |
| `robots.txt`, `sitemap.xml`, `favicon.ico` | Search-engine files and the browser icon. |

## Enquiries, chat and packages

- **Enquiry forms** (41 page forms and the homepage quick form) show a **Review your enquiry** window. **Send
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

## Logo and brand colours (December 2026)

| Colour | Code | Used for |
| --- | --- | --- |
| Navy | `#012647` | Headings, large areas, buttons |
| Red | `#E8050C` | One thing to notice: the "Free consultation" button |
| Sky blue | `#0291EA` | Small touches |
| Deeper sky blue | `#0269AB`, `#0270B8` | Links; buttons on navy areas |
| White | `#FFFFFF` | Background |

- The main colours are named at the top of `edition.css`; some shades are written directly in the other `.css` files.
- The logo is `assets/wottt-logo.webp` (square, white background). The wolf badge is used for `favicon.ico` and the
  icons in `assets/img/brand/`. `assets/wottt-official.webp` holds the same new logo for any older outside link.
- After changing a `.css` file or an icon, change `brand20261223` in the pages to a new word, so that browsers
  fetch the new version instead of a saved copy.

## Rolling back

Commit `9927362` is the last version of the previous site; `861f713` is the first redesign release.
Commit `357b2f4` is the last version before the new logo and brand colours (`01a8d01`).
To undo a bad change, make a new commit that reverses it (`git revert <commit>`), push, and deploy as above.
Never rewrite history. Because deploys don't delete, files added by the reverted change stay on the server
until removed by hand.
