# Abhishek Kumar — Portfolio

A personal portfolio showcasing AI-assisted video production, motion design, and educational storytelling. Built with Next.js and deployed on Vercel.

**Live:** https://abhishek-portfolio-rouge-three.vercel.app

## About

This portfolio highlights selected promotional and educational films created for PW (Physics Wallah). It brings together AI video generation, AI voice/narration, video editing, motion graphics, and end-to-end post-production work.

The site presents:

- Selected work with embedded video playback (YouTube)
- Promotional films and educational films, filterable by category
- A detailed toolkit and behind-the-frames workflow breakdown
- Background, experience, education, and contact information

## Features

- **Video showcase** — project cards open an in-page modal with a YouTube embed or direct video.
- **Category filtering** — switch between promotional and educational work.
- **Responsive design** — mobile-first layout with a custom editorial visual style.
- **SEO and metadata** — Open Graph, Twitter cards, and JSON-LD person/website schema.
- **Accessible dialogs** — focus trapping, escape-to-close, and keyboard navigation.
- **Resume download** — downloadable PDF linked from the profile.

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- [Vercel](https://vercel.com) for hosting

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout, fonts, and metadata
    page.tsx          # Home page entry
    globals.css       # Global styles and Tailwind setup
  components/
    Portfolio.tsx     # Main portfolio UI (work, toolkit, about, modal)
  data/
    projects.ts       # Project data: titles, videos, thumbnails, metadata
public/
  thumbnails/         # Project thumbnails (edu/, promo/)
  portrait.PNG        # Profile image
  Abhishek_Kumar_Resume.pdf
```

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Managing Content

Project content lives in [`src/data/projects.ts`](src/data/projects.ts). Each entry defines a `Project`:

- `title`, `subjectOrProduct`, `description`, `myContribution`
- `sourceVideoUrl` and `embedUrl` (YouTube, Vimeo, Google Drive, direct file, or Canva)
- `videoProvider` — controls whether the modal renders a `<video>` or an `<iframe>`
- `thumbnailUrl`, `duration`, `featured`, and category-specific fields

To add a new project, append an object to the `projects` array. To embed a YouTube video, set:

```ts
sourceVideoUrl: "https://youtu.be/<VIDEO_ID>",
embedUrl: "https://www.youtube.com/embed/<VIDEO_ID>",
videoProvider: "youtube",
```

For Google Drive, use the preview embed: `https://drive.google.com/file/d/<FILE_ID>/preview` with `videoProvider: "gdrive"`.

## Deployment

This project is deployed to [Vercel](https://vercel.com). To deploy manually:

```bash
npx vercel deploy --prod --yes
```

Large local `.mp4` masters are excluded from deployment via [`.vercelignore`](.vercelignore) (and from Git via `.gitignore`). Videos are hosted on YouTube and embedded, so the repository and deploy stay lightweight.

## Disclaimer

Selected works featured in this portfolio were created during professional work with PW (Physics Wallah) and are shown to demonstrate contributions to video editing, motion design, and AI-assisted content production. All applicable trademarks, brand assets, and content rights remain with PW and/or their respective rights holders. This is an independent personal portfolio and is not an official PW website or endorsement. Public display is subject to applicable permissions.
