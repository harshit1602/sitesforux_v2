# SitesforUX

A curated library of UI/UX design resources, tools, assets and inspiration for designers and developers.

![SitesforUX](public/og-default.jpg)

## Features

- **16 categories in 4 sections**: Assets, Inspiration, Resources and Tools
- **Google Sheets as the CMS**: edit a row and the site shows it, with no redeploy
- **Mega-menus** with a featured resource that changes each time a menu opens
- **Resource details popup** with description, tags, pricing and submitter
- **Editor's Choice and Weekly Drop** carousels
- **SEO**: per-page metadata, JSON-LD, sitemap and robots.txt
- **Responsive** from phone to desktop
- Newsletter sign-up and resource submission forms

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Google Sheets API, Phosphor Icons, FormBold, Google Analytics

## How it works

Each category is a tab in one Google Sheet. Route handlers under `app/api/sheets` read it with a read-only service account, so the credentials stay on the server. Pages render on request, so the content and counts are live.

```
app/            Pages, API routes, sitemap and robots
components/     UI components
lib/            Categories, data fetching, Sheets client, analytics
public/         Static images
```

## Run it locally

You need Node.js 20.9 or later, and a Google service account with read access to the Sheet.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

Import the repository in Vercel and add the three `GOOGLE_*` variables from `.env.example`. The site URL is detected automatically.
