# Nusrat Jahan Setu — CV Website (Vercel)

Public site: `/`  ·  Admin panel: `/admin`

## Deploy
1. Push this folder to GitHub (or run `vercel` in it). Framework preset: **Other**. Output directory: `public`.
2. In Vercel → **Storage** → add **Upstash Redis** (Marketplace) and connect it to the project. This auto-adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. In Vercel → **Settings → Environment Variables** add:
   - `ADMIN_PASSWORD` = a strong password
   - `TOKEN_SECRET` = any long random string
4. Redeploy. Open `/admin`, log in, edit anything, click **Save changes**.

Until the database is connected, the site shows the content from `public/default-content.json`.
