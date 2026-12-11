# Lognira IT Solutions

Corporate website for Lognira IT Solutions. It is a static React single-page application: AI, automation, enterprise software, industries, solutions, projects, insights and a validated contact form. There is no application server.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

Copy `.env.example` to `.env` if you want to set the public site URL, a contact endpoint, or business contact details. Leave values blank until they are confirmed. Do not invent an address, phone number or email in the source.

## Production build

```bash
npm install
npm run build
```

The build type-checks the project, writes `public/sitemap.xml` and `public/robots.txt` from the page data, and outputs a static site in `dist/`.

Preview the production build locally:

```bash
npm run preview
```

## Hostinger deployment

This site is static. The hosting plan does not need Node.js after the build.

1. On your own machine, run `npm install` and `npm run build`.
2. In Hostinger, open the domain’s file manager (or an FTP client) and go to `public_html`.
3. Upload the **contents** of `dist/` into `public_html`. Include `index.html`, the `assets` folder, `images`, `favicon` files, `robots.txt`, `sitemap.xml` and `.htaccess`.
4. Do not upload `node_modules` or the project source unless you have a separate reason to keep a copy off the web root.
5. Point the domain at this hosting account. In hPanel, use **Domains** and set the document root to `public_html` for the apex domain.
6. Enable SSL in hPanel (**SSL**, then install a free certificate or your own). Turn on HTTPS redirect so `http://` requests go to `https://`.
7. Set `VITE_SITE_URL` to the live origin, for example `https://lognira.com`, and run `npm run build` again before uploading so canonical URLs, Open Graph tags and the sitemap use that domain.
8. Visit a deep link such as `/solutions/ppe-detection` and refresh the browser. `.htaccess` sends unknown paths to `index.html` so the React router can open the page.

Asset paths are root-relative (`/assets/...`), which is what a Hostinger site served from the domain root expects. Do not set a Vite `base` other than `/` unless the site will live in a subfolder.

## Contact form

`VITE_CONTACT_ENDPOINT` is optional.

- When it is empty, the form still validates name, company, email, phone, country, service, description and privacy consent. The success message says the enquiry was **not** sent.
- When it is set to an HTTPS endpoint you control, the browser `POST`s JSON to that URL. Do not put API keys in this frontend. If the endpoint needs a secret, keep the secret on the service that receives the form.

Optional contact and social values (`VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS`, `VITE_SOCIAL_*`) are shown only when they are non-empty. They live in `src/config/site.ts` via environment variables.

## Content

Page copy is centralized in `src/data/`. Routes are declared in `src/App.tsx`. The sitemap is generated from the `slug` fields in the data files.

Photographs are stored locally under `src/assets/images` and were downloaded from Unsplash and Pexels under those services’ licences. They are not hotlinked.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Typecheck, sitemap, production build to `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run sitemap` | Regenerate `public/sitemap.xml` and `public/robots.txt` |
