# Support Center

A responsive support dashboard built with Next.js, TypeScript, Tailwind CSS, Axios and TanStack Query. Uses the public Ababil mock API, with no authentication or local request fixtures.

## Run locally

Use Node.js 22 or newer and npm. From the project root:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The API URL defaults to `https://ababilb2b.ir`. To override it, copy `.env.example` to `.env.local` and restart the dev server.

```bash
npm run lint
npm run typecheck
npm run build
```

## Implementation

- Category-specific metadata and request filters; status tabs are single-select, with Unread sent separately as `unread=true` instead of a status value. Click the selected tab again to clear it. A manually supplied URL can contain both filters, which the API supports.
- Server-side sorting and pagination (10, 20, 50 or 100 rows), API-provided counts, cached queries and cancellation of obsolete requests.
- URL query parameters hold the applied filters, sort and pagination. Reference search is debounced by 400 ms; the Search button applies the remaining filters immediately. Filter changes return to page 1. URL updates replace the current history entry.
- Responsive request cards, loading skeleton, empty/error states, limited retries with `Retry-After` handling for 429, and on-demand details.
- Request details display returned fields without assuming an unverified nested schema. The New Request button is disabled; the optional creation form is not implemented.

## API scenarios

Add `?scenario=slow`, `?scenario=empty`, `?scenario=error`, or `?scenario=rate_limit` to the URL to test the list. Remove `scenario` to return to normal behavior. Scenario is passed to the list endpoint, not to metadata.

## Verification notes

The metadata and list interfaces were based on actual JSON responses supplied during development. The detail-response schema was not supplied; the detail component renders fields from the actual response. Header notifications/profile are decorative because no matching API was specified.

Source syntax, standalone TypeScript types/utilities, URL parameter logic, and selected Tailwind utilities were checked locally. Dependencies could not be installed or the live API tested in the offline editing environment, so a full build and browser test remain necessary. Run the checks above after installing. The starter lockfile was removed because it did not include the new dependencies and could not be regenerated offline. Run `npm install` to generate a fresh lockfile and commit it before publishing the project.
