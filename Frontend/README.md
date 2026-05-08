# Coaching Website Frontend

This repository contains the frontend for the Coaching Website built with React, Vite, Tailwind CSS, and DaisyUI.

## Project overview

- Framework: React 19
- Bundler / dev server: Vite
- Styling: Tailwind CSS 4 + DaisyUI
- Routing: react-router-dom v7
- HTTP client: native `fetch` helper in `src/api/api.js`
- Admin dashboard and public marketing pages are both included in the same app

## Key features

- Public pages: Home, Courses, Features, Blog, Contact, About
- Blog detail pages: `/blog/:id`
- Admin section: `/admin/dashboard`, `/admin/manage-courses`, `/admin/manage-blogs`, `/admin/manage-testimonials`
- Centralized API helper that attaches `Authorization` bearer tokens from `localStorage`

## Prerequisites

- Node.js 18+ (or later)
- npm

## Setup

From `Frontend/`:

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the URL shown by Vite (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## API integration

The frontend uses `src/api/api.js` with a default backend base URL of:

```js
const BASE_URL = 'http://localhost:3000/api'
```

If you want to run the backend locally, start the server from `Backend/`.

## Folder structure

- `src/main.jsx` — app entry point
- `src/App.jsx` — route definitions and public/admin layouts
- `src/api/api.js` — centralized API helper and endpoints
- `src/components/` — reusable UI components and layout pieces
- `src/pages/` — public page views
- `src/index.css` and `src/typography.css` — global styles

## Notes

- The app uses a public layout with shared header, footer, and floating widgets.
- Admin routes are rendered separately from the public layout.
- Add or update the API base URL in `src/api/api.js` if your backend runs on a different host or port.
