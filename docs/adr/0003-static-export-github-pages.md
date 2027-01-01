# Static Export on GitHub Pages with Daily Refresh

## Status
accepted

Supersedes ADR-0002. We host the portfolio at `https://mhdio64.github.io/` directly from the `mhdio64/mhdio64.github.io` repository using Next.js `output: 'export'`, `trailingSlash: true`, and `public/.nojekyll` so root-relative assets and routes work with zero `basePath` rewriting. A GitHub Actions workflow rebuilds and deploys on every push to `main` and on a daily cron schedule using `secrets.GITHUB_TOKEN` to refresh the `/log` GitHub snapshot, falling back cleanly to `STATIC_GITHUB_SNAPSHOT` if the API is unreachable.

## Considered Options
- **Vercel with hourly ISR**: slightly fresher `/log` data, but adds a separate hosting platform when `mhdio64.github.io` keeps code and hosting in one repo.
- **Project repo (`mhdio64/portfolio`) with `basePath`**: requires prefixing all `/public/` asset URLs across components.
