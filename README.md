# Personal Portfolio

**Live site: https://najafabbas1.github.io/Portfolio/**

Single-page portfolio built with React, TypeScript, Vite and Tailwind CSS. Sections: hero, about,
professional experience, education, projects, skills and contact (GitHub, LinkedIn, WhatsApp, email
and other socials).

## Editing the content

All text, links and lists live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update that file
to change the profile, socials, experience, education, projects and skills — the components read
from it, so no markup changes are needed.

- WhatsApp: set `profile.whatsapp` to your number in international format, digits only
  (e.g. `923001234567`). The site builds a `https://wa.me/...` link with a prefilled message.
- Resume: drop a PDF in `public/` and set `profile.resumeUrl` (e.g. `/resume.pdf`).
- Photo: drop an image in `public/` and set `profile.avatarUrl` (e.g. `/avatar.jpg`).

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # production bundle in dist/
npm run preview
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to
`main`. Enable it once in the repository under **Settings → Pages → Build and deployment → Source →
GitHub Actions**.

If the site is served from `https://<user>.github.io/<repo>/` rather than a custom domain or
`<user>.github.io`, set the repository name as the base path:

```bash
VITE_BASE=/<repo>/ npm run build
```

The workflow already passes `VITE_BASE=/${{ github.event.repository.name }}/`.
