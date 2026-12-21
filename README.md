# bogdankim.com

Plain HTML and CSS, built by one Node script with no dependencies.

- `node dev.mjs` runs the site at http://localhost:4321 and rebuilds on save. Refresh to see changes.
- `node build.mjs` writes the finished site to `dist/`.
- Text, projects and news are in `src/pages.mjs`. Styles are in `src/style.css`.

Vercel deploys every push to `main`.
