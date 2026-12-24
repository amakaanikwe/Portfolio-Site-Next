# Amaka Anikwe Portfolio

A responsive portfolio built with Next.js App Router and TypeScript.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form configuration

The contact route sends messages through Gmail SMTP. Copy `.env.example` to
`.env.local` and provide an app-specific Gmail credential:

```text
GMAIL_USER=your-address@example.com
GMAIL_PASS=your-app-password
```

Keep `.env.local` out of source control. The form validates the submitted
fields on the server and reports delivery or configuration errors in the page.

## Project structure

- `src/app/` — Next.js page, root layout, and API route
- `src/components/<Component>/` — each component's TSX and colocated CSS Module
- `src/data/` — typed skills and project content
- `src/scripts/` — browser-side TypeScript helpers
- `src/styles/` — global resets, design tokens, and shared utilities

## Checks

```bash
npm test
npm run lint
npm run typecheck
npm run build
```
