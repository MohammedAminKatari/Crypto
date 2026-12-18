# TATU University Website

A frontend-only university website concept built with React, React Router, CSS, and Vite. It includes a public-facing university site and a separate demonstration admin interface.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` to check the code and `npm run build` to create a production build.

## Vercel

The project is linked to the Vercel project `university-website` and its GitHub `main` branch. Pushes to `main` are deployed by the connected Git integration. `vercel.json` configures the Vite build output and client-side route fallback. The current production deployment is available at [crypto-pi.vercel.app](https://crypto-pi.vercel.app).

## Pages

The public website includes the homepage, About Us, departments, programmes, admissions, an application form, application tracking, news, announcements, events, gallery, and contact pages.

The admin area is available at `/admin/login` and includes a dashboard plus management screens for programmes, departments, admissions, applications, news, announcements, events, gallery, and enquiries. The admin sign-in and editing controls are demonstrations only.

## Frontend-only demo

There is no backend, API, database, or real authentication. Application tracking uses browser local storage for the demo application submitted in that browser. Admin edits and uploads are only held in the current page session. Campus photography is loaded from Unsplash image URLs.
