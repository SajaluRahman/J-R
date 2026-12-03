# Jasalu & Rinsa — Save the Date

A mobile-first editorial wedding invitation website for a Kerala Muslim wedding, built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Setup & Local Development

If starting from scratch:
```bash
npx create-next-app@14 . --typescript --tailwind --eslint --app
npm i framer-motion
```

In this project directory, simply install dependencies and start the dev server:
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or inspect at `390px` mobile width).

## Replacing Placeholder Images & Audio

All copy, dates, venue details, and image paths are centralized in `lib/constants.ts`.

1. **Venue Photo**: Replace `public/images/venue.svg` with your `.jpg` or `.webp` photo, and update the path in `lib/constants.ts`.
2. **Gallery ("Our Moments")**: Replace `public/images/gallery-1.svg` through `gallery-7.svg` with your photos and update `GALLERY_ITEMS` in `lib/constants.ts`.
3. **Background Music**: Replace `public/audio/music.m4a` (and/or `AUDIO_SRC` in `lib/constants.ts`) with a soft instrumental or nasheed track (autoplays on load or on the guest's first tap, with a speaker mute/unmute toggle).

## Deploying on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Update `SITE_CONFIG.url` in `lib/constants.ts` to your production domain so Open Graph previews and WhatsApp sharing links point to the live URL.
4. Click **Deploy** — Vercel auto-detects Next.js 14 and builds with zero extra configuration.
