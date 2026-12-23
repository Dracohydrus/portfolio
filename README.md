# Portfolio

My career portfolio. A static [Astro](https://astro.build) site with no client framework.

## Change something

| To change | Edit |
| --- | --- |
| A job | `src/content/work/*.md` |
| A project | `src/content/projects/*.md` (add a file to add a project) |
| Headline, links, skills, public repos, AI section | `src/data/site.ts` |
| Colours and layout | `src/styles/global.css` |

This repo is public, and so is its history. Keep client names, internal system names and private numbers out of every commit.

## Run it

```bash
npm install
npm run dev
```

## Hosting

Cloudflare Pages. Build command `npm run build`, output folder `dist`. Every push to `main` goes live.
Set the `SITE` environment variable to the final address so the canonical link is right.
