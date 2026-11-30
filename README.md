<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/78deb437-f09b-4916-a695-e6bb766fe5c4

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy

The API uses SQLite and stores uploaded images on disk, so the backend needs a persistent disk.

1. Push this project to a Git provider and create a Render Blueprint from `render.yaml`. Provide the prompted administrator credentials and wait for the service to deploy.
2. Copy the Render service's HTTPS origin, without a trailing slash.
3. In the Vercel `npay-market` project, set `BACKEND_URL` to that origin for Production (and Preview if needed), then deploy this project. The Vercel routes proxy `/api/*` and `/uploads/*` to Render.

Do not deploy the Vercel frontend before the Render backend is available; marketplace data, sign-in, and image uploads depend on it.
