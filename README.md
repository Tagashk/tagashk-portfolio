# Tagash Kebena — Portfolio

Personal portfolio for a full-stack web developer, live at **https://tagashk.de**.

Built with **Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Lucide icons**, exported as a fully static site, so it runs on any regular web host (Hostinger) with no Node.js server.

## Features

- Dark navy design with glassmorphism cards, animated gradient text and soft glow background
- Sticky navigation with active-section highlighting, mobile menu and scroll-to-top button
- Sections: Hero, About, Skills, Projects (large featured card), Experience & Education timeline, Contact
- Contact form that opens the visitor's email app with the message filled in (no backend needed)
- Accessible: semantic HTML, skip link, keyboard focus styles, respects "reduce motion"
- SEO: page metadata, Open Graph/Twitter cards, JSON-LD (Person), `sitemap.xml` and `robots.txt`

## Requirements

- Node.js 20 or newer
- npm

## Installation

```bash
git clone https://github.com/Tagashk/<repo-name>.git
cd tagashk-portfolio
npm install
```

## Development

```bash
npm run dev     # http://localhost:3000
npm run lint    # check code style
```

## Editing content

All text lives in **`src/data/profile.ts`**: name, intro, about, skills, projects and the timeline.

| To do this | Change this |
|---|---|
| Show the **Download Resume** buttons | Put your PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` |
| Show **LinkedIn** links | Set `linkedin: "https://www.linkedin.com/in/your-name"` |
| Add a project screenshot | Save it in `public/projects/` and set the project's `image` |
| Add a live demo link | Set the project's `demo` URL |
| Add a certification or job | Copy the commented template in `timeline` |
| Change the photo | Replace `public/tagash.jpg` (square, about 400×400) |

Colors are defined at the top of `src/app/globals.css`.

## Project structure

```
src/
  app/          layout (SEO, fonts), page, 404, sitemap, robots, icon
  components/   one file per section + shared pieces (Button, Section, Reveal)
  data/         profile.ts — all site content
public/         photo, project screenshots, .htaccess
```

## Build

```bash
npm run build
```

This creates the static site in the **`out/`** folder.

## Deploying to Hostinger

1. Run `npm run build`.
2. In Hostinger hPanel, open **Files → File Manager → public_html**.
3. Back up the current site first: select everything in `public_html`, **Compress** it to a zip and download it.
4. Delete the old files in `public_html`.
5. Upload **the contents of `out/`** (not the folder itself), including the hidden **`.htaccess`** file. Tip: zip the contents of `out/`, upload the zip and use **Extract**.
6. Visit https://tagashk.de and hard-refresh (Cmd+Shift+R).

`.htaccess` forces HTTPS, serves the custom 404 page and sets browser caching.

## Deploying elsewhere

The `out/` folder works on any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
