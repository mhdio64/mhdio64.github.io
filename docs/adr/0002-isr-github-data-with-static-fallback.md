# Hourly ISR GitHub Activity with Static Snapshot Fallback

## Status
superseded by ADR-0003

We want the `/log` route and `/` KPI strip to reflect live repository activity from `mhdio64` without adding a database or hitting GitHub's unauthenticated client-side rate limit (60 req/hr per visitor IP). We fetch GitHub API data on the server with Next.js hourly ISR (`revalidate = 3600`) for Vercel deployment and commit a curated static snapshot fallback so builds and offline/rate-limited renders stay fast and never break.

## Considered Options
- **Client-side GitHub API fetches**: exposes every visitor to rate limits and loading flicker.
- **Database-backed sync job**: unnecessary operational overhead for a personal portfolio (violates KISS).
