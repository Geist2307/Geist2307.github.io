# geist2307.github.io

Personal site of Andrei-Ioan Bleahu, built with Angular and prerendered to static files for GitHub Pages.

## Editing the text

All page text lives in `src/app/content/`, one file per page:

| File | Page |
| --- | --- |
| `site.ts` | Top bar, footer, contact details, CV link |
| `home.ts` | Home |
| `education.ts` | Education |
| `projects.ts` | Projects (the open-source cards load live from GitHub) |
| `blog.ts` | Data Science Corner |

Files served as they are (CV, dissertation, transcripts, photo) live in `public/`.
Colours, spacing and type are tokens at the top of `src/styles.css`.

## Running it

```
npm install
npm start        # preview at http://localhost:4200
npm run build    # static site in dist/site/browser
```

## Publishing

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The repository's Pages source must be set to "GitHub Actions".
