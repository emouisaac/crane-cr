# Deployment Guide

## Render

This repository includes a Render Blueprint in `render.yaml`. In Render, create a Blueprint from this repository and select the `main` branch. The Blueprint creates the Node web service, PostgreSQL database, and persistent storage volume. It runs migrations before starting the app and generates both JWT secrets.

During Blueprint creation, provide `SUPER_ADMIN_USERNAME`, `SUPER_ADMIN_PASSWORD`, and `SUPER_ADMIN_EMAIL` in Render's secret prompt. Do not put these values in Git.

The deployed app is full stack and serves its own frontend and API from one origin, which the session cookie setup requires. Use the Render service URL for the app after deployment. GitHub Pages cannot host the API or the session flow; the existing `github.io` address can forward users to the Render app after that URL is known.

After Render creates the service, copy its public `https://...onrender.com` URL into the `crane-app-url` meta tag in `index.html`, `login.html`, `admin-login.html`, `admin.html`, `super-admin-login.html`, and `super-admin.html`, then push that change. The small redirect script sends GitHub Pages visitors to the corresponding page on Render. The app uses its same-origin `/api` paths after the redirect.

The Blueprint uses paid persistent compute and storage so account data and uploads survive deploys. Render shows the current charges before you create the Blueprint.

## Railway

1. Provision a PostgreSQL plugin.
2. Add a persistent volume for `backend/storage`.
3. Set `DATABASE_URL`, secrets, and `APP_ORIGIN`.
4. Start with:

```bash
npm run migrate && npm start
```

## VPS

1. Install Node.js 20+ and PostgreSQL 16+.
2. Clone the repo and create `.env`.
3. Create directories for persistent uploads and backups.
4. Run:

```bash
npm install
npm run migrate
npm start
```

5. Put the app behind Nginx or Caddy with HTTPS enabled.

## Docker

```bash
docker compose up --build
```

This brings up the app and PostgreSQL with named volumes for database persistence and application storage.

## Production Checklist

- Use long random JWT secrets.
- Set `COOKIE_SECURE=true`.
- Set `APP_ORIGIN` to the exact public origin.
- Mount persistent storage for `backend/storage`.
- Enable platform-level snapshots for PostgreSQL.
- Monitor backup creation and periodically test restore.
