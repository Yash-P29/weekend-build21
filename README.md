# For Misha, with love ♡

A warm, responsive React digital gift page for Tanaya (Misha) featuring an illustrated sweater, an interactive envelope and personal letter, and a small scrapbook of shared moments.

## Run it locally

You’ll need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL Vite prints in your terminal. To create a production build:

```bash
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the **Root Directory** as `./` (the repository root).
4. Vercel detects Vite automatically (`npm run build` as the build command and `dist` as the output directory).
5. Click **Deploy**. Future pushes to the main branch will deploy automatically.

## Personal touches

- The letter, memory captions, and page copy live in `src/App.jsx`.
- The colors, typography, animations, and responsive layout live in `src/styles.css`.
- The sweater illustration is `public/sweater.svg`, and the scrapbook photos live in `public/memories/`.
