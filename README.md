# studio-site

The front page of **onlinebuildstudio.com**: one page listing every app. It is served from the VPS
(`2.29.152.218`) by the shared edge Caddy (repo `caddy`, site file `sites/studio.caddy`).

Plain HTML and CSS, no build step, no web fonts. Two small scripts add the screenshot galleries and the copy-address
button; the page works without them. Light and dark follow the system.

## Layout

```
index.html            the hub: header, hero, product strip, phone apps and games, business apps, contact, footer
assets/css/site.css   all styles (light and dark tokens at the top)
assets/icons/         app icons (square; shown at 56 px) and the studio favicon
assets/img/           app screenshots (WebP, sample data only)
404.html              not-found page (Caddy serves it for any missing path)
robots.txt, sitemap.xml
scripts/deploy.sh     publishes the committed site to /opt/sites/studio-site on the server
```

Old Care First addresses on this domain (`/book`, `/treatments/…`, `/admin/…`) are redirected (301) to
`carefirst.onlinebuildstudio.com` by Caddy itself, in the edge repo's `sites/studio.caddy`. Its path list must
match `PAGES` in `dental-webpage/backend/app/site.py`.

## Add or update an app

1. Add its icon to `assets/icons/` (square, at least 112 px).
2. Add a link to the `.products` strip under the hero (icon, name, status), with a `p-<app>` tint class in
   `site.css` for light and dark.
3. **Phone app or game:** copy an `<article class="stage …">` in the `.apps` section and give it its own colour class
   in `site.css`. Two portrait screens go in `.pair`, three in `.fan`, with `.phone` frames (480 px wide WebP);
   landscape screens go in `.screens` (960 px wide WebP). **Business app:** copy an
   `<article class="gallery biz <app>" data-gallery>` card and add the app's tint, ink, button and pill colours as a
   `.<app>` class in `site.css` (light, and dark under `prefers-color-scheme`). The head holds a serif `.lead` line
   and a `.desc`; the card holds
   five web screens (`<app>-web-<screen>.webp` at 1440×900 plus a 400×250 `-thumb.webp`), and, if the app has a
   phone app, five phone screens (`<app>-app-<screen>.webp`, 540 px wide) behind the Web app / Mobile app switch
   (`assets/js/gallery.js`). Leave out the `.g-switch` and `.g-app` blocks when there is no phone app. Use sample
   data only. A website with one screenshot uses an `<article class="feature biz <app>">` card, and one with none an
   `<a class="web">` row.
4. Set the status in the `.pill` (Live on Google Play, Closed testing, Coming soon). When an app goes live, add its store
   link to its card and to the contact section's "Get the apps" tile. Apps in closed testing get a row in the shared
   `#early-access` section (`.early-apps`: testing page and store link; every app uses the same tester group) and an
   "Early access" row in that tile. When an app leaves closed testing, remove its row and point those links at the store.
5. Add the app's name to the meta description in `<head>`.
6. After changing `site.css`, bump the `?v=` on its link in `index.html` and `404.html`.
7. Commit, push, and deploy (below).

## Preview locally

```bash
python3 -m http.server 8090 --directory .
```

Open <http://localhost:8090>.

## Deploy

**Production ships only `origin/release/prod`.** Work lands on `main`; to release, fast-forward `release/prod` to
`main` and push both (as `reizzonWAN`). Then, in a visible terminal (the `vps-deploy` skill's rules apply):

```bash
scripts/deploy.sh deploy@2.29.152.218
```

It fetches origin, exports exactly `origin/release/prod` with `git archive`, and rsyncs it into
`/opt/sites/studio-site`; local or unpushed changes never ship. Caddy serves straight from disk, so there is nothing
to restart. Emergency hotfix only: `DEPLOY_REF=<commit> scripts/deploy.sh …`, then merge it into `release/prod`.

Deploys are always manual, like Care First and Dental Management. The GitHub workflow only verifies the site; it has
no deploy job and no server credentials. Publish after Dental Management is deployed, so the homepage never links to
an app that isn't live.

**First-time setup** (once, on the server): `sudo install -d -m 755 -o deploy -g deploy /opt/sites/studio-site`.
The edge's compose file mounts `/opt/sites` read-only at `/srv`.

## Links

The Legal links point at the legal site on the VPS, `https://legal.onlinebuildstudio.com/` (repo `app--legal`).
The GitHub Pages copy at `reizzonwan.github.io/app--legal/` keeps serving the links in the app stores.
