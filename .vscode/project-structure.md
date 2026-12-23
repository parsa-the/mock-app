# Project Structure

This file maintains an up-to-date list of project files and structure.

## File Structure

- 📁 `.next/`
  - 📁 `.next/types/`
    - 📄 `.next/types/cache-life.d.ts` (TypeScript)
      - *Exports:* `cacheLife`, `cacheLife`, `cacheLife`, `cacheLife`, `cacheLife`, `cacheLife`, `cacheLife`
    - 📄 `.next/types/root-params.d.ts` (TypeScript)
    - 📄 `.next/types/routes.d.ts` (TypeScript)
      - *Exports:* `AppRoutes`, `PageRoutes`, `LayoutRoutes`, `RedirectRoutes`, `RewriteRoutes`, `ParamMap`
    - 📄 `.next/types/validator.ts` (TypeScript)
      - *Imports:* `./routes.js`, `next/types.js`
- 📁 `.vscode/`
- 📁 `app/`
  - 📄 `app/favicon.ico` (Unknown)
  - 📄 `app/globals.css` (CSS)
  - 📄 `app/layout.tsx` (React TypeScript)
    - *Imports:* `next`, `next/font/google`, `./globals.css`
    - *Exports:* `RootLayout`
  - 📄 `app/page.tsx` (React TypeScript)
    - *Imports:* `next/image`
    - *Exports:* `Home`
- 📁 `public/`
  - 📄 `public/file.svg` (Unknown)
  - 📄 `public/globe.svg` (Unknown)
  - 📄 `public/next.svg` (Unknown)
  - 📄 `public/vercel.svg` (Unknown)
  - 📄 `public/window.svg` (Unknown)
- 📄 `.gitignore` (Unknown)
- 📄 `AGENTS.md` (Markdown)
- 📄 `eslint.config.mjs` (Unknown)
- 📄 `next-env.d.ts` (TypeScript)
  - *Imports:* `./.next/types/routes.d.ts`, `./.next/types/root-params.d.ts`
- 📄 `next.config.ts` (TypeScript)
  - *Imports:* `next`
- 📄 `package-lock.json` (JSON)
- 📄 `package.json` (JSON)
- 📄 `README.md` (Markdown)
- 📄 `tsconfig.json` (JSON)

---
Last updated: 2026-12-23T12:26:22.843Z
