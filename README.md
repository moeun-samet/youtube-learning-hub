# youtube-learning-hub

**SAMET Academy** — Interactive Next.js learning portal powered automatically by YouTube channel [`@Samet99448`](https://www.youtube.com/@Samet99448/videos).

## Features

- **Automatic YouTube Playlist & Upload Sync**: Dynamically discovers public playlists and newly uploaded tutorial videos from `@Samet99448`, with 60s revalidation, tab-focus auto-refresh, and a manual **Sync YouTube** button (`/api/videos?refresh=1`).
- **Published Video Collections & Topic Tracks**: Browse directly by YouTube Playlists (`python`, `មេរៀន`, and any newly created playlists) or structured skill tracks (*Backend & Architecture*, *Programming, Git & DevOps*, *Cloud, APIs & Automation*, *Office & Computer Basics*).
- **Classroom Player (`/lesson/[id]`)**: Embedded YouTube player with playlist/track curriculum sidebar, Previous/Next navigation, completion tracking, bookmarks, auto-saved Markdown study notes (with `.md` export), and interactive self-check quizzes.
- **Bilingual Khmer / English UI & Dark/Light Mode**: Built with `Noto Sans Khmer` + `Plus Jakarta Sans` + `JetBrains Mono`.

## Getting Started Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy on Vercel

This project is ready for zero-configuration deployment on [Vercel](https://vercel.com/new):

1. Push this repository to GitHub (`moeun-samet/youtube-learning-hub`).
2. Import the repository in **Vercel -> Add New Project**.
3. Keep the default **Next.js** framework preset (no environment variables required).
4. Click **Deploy**.
