# Rehux Star Zone (Simple Birthday Site)

A lightweight, mobile-first birthday website built with plain HTML, CSS, and JavaScript (no build step required).

## Quick Customize
1. Put his photos inside `photos/` next to `index.html` (for example `photos/pic5.jpg`).
2. Open `app.js` and edit the `CONFIG` object at the top:
   - `name`, `handle`, `avatarUrl`, `tagline`
   - `stories` and `photos` (`image: "photos/pic5.jpg"`)
   - `enableBirthdayLock: true` if you want the site locked with the Dec 10 countdown until midnight.

## Preview Locally
Double-click `index.html` to open it in any browser.

## Deploy to Vercel via Git
1. Push this folder to a GitHub (or GitLab / Bitbucket) repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/rehux-star-zone.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import that repository.
3. Keep the Framework Preset as **Other** (no build command needed, Output Directory `.`) and click **Deploy**.
4. Every future `git push` will automatically redeploy the site.
