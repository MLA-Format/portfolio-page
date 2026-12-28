# portfolio-page

My personal portfolio website, designed to look like a terminal session. Each section is shown as the output of a command, such as `tree` for skills, `git log` for experience, and `curl` for my resume.

## Features

- Terminal-style interface that works on desktop and mobile
- Skills, projects, experience, education, and contacts loaded from a backend API
- Resume available at a short URL, `/resume.pdf`
- Link preview image for sites like LinkedIn, created from the current site data
- Screen reader support
- Custom 404 page

## Tech Stack

- **Frontend:** [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [Vite](https://vite.dev/)
- **Server:** [Hono](https://hono.dev/) on [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- **Storage:** [Cloudflare R2](https://developers.cloudflare.com/r2/)
- **Link preview image:** [Cloudflare Browser Run](https://developers.cloudflare.com/browser-run/)

## Getting Started

### Prerequisites

- Node.js 22.12 or later
- [Docker](https://docs.docker.com/get-started/get-docker/) and [uv](https://docs.astral.sh/uv/getting-started/installation/) (only needed to run the backend locally)
- A Cloudflare account (only needed to deploy)

### Installation

```bash
git clone https://github.com/MLA-Format/portfolio-page.git
cd portfolio-page
npm ci
```

### Running Locally

```bash
npm run dev
```

The site will be available at [http://localhost:5173](http://localhost:5173). Sections that need the backend or stored files will show an error until those are set up.

#### Backend

The data comes from `portfolio-worker`, a separate project. To use it with this site, run its database in Docker and its API directly on your machine. In the `portfolio-worker` project:

```bash
docker compose up -d postgres
npm ci
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgresql://postgres:postgres@localhost:5433/portfolio_dev"
npm run dev
```

In PowerShell, use `$env:NAME = "value"` instead of `export`.

Wrangler connects the site to the API automatically. The database starts out empty, so the sections will show an error until its tables are created. The `portfolio-worker` README lists the tables.

`docker compose up --build` runs the API in Docker as well, at `http://localhost:8787`. This is useful for working on the API by itself, but the site cannot connect to it there.

#### Files

The local storage bucket starts out empty. Add files to it with Wrangler:

```bash
npx wrangler r2 object put portfolio-bucket/resume.pdf --file=resume.pdf --content-type=application/pdf --local
```

The site uses `resume.pdf`, `headshot.png`, `favicon.svg`, and any icons named in the backend data.

## Configuration

The name, role, location, and about text are set in [src/react-app/profile.ts](src/react-app/profile.ts), along with the skills and site address shown on the link preview image. The link preview's title and description are set in [index.html](index.html). Colors and fonts are set in [src/react-app/index.css](src/react-app/index.css).

The Worker uses three bindings, which are defined in [wrangler.json](wrangler.json):

| Binding | Resource | Purpose |
| --- | --- | --- |
| `worker` | `portfolio-worker` | Backend API |
| `bucket` | `portfolio-bucket` | R2 bucket for the resume, headshot, favicon, and icons |
| `browser` | Browser Run | Takes the screenshot used as the link preview image |

## Routes

| Path | Description |
| --- | --- |
| `/` | Portfolio page |
| `/api/*` | Forwards requests to the backend (`/api/skills` becomes `/skills`) |
| `/docs` | Interactive API docs from the backend |
| `/media/*` | Files from the R2 bucket |
| `/resume.pdf` | Resume |
| `/og-image.png` | Link preview image |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Check types and build for production |
| `npm run preview` | Build and preview the production version locally |
| `npm run lint` | Run ESLint |
| `npm run check` | Build and test the deployment without publishing |
| `npm run deploy` | Deploy the last build to Cloudflare |
| `npm run cf-typegen` | Regenerate types after changing `wrangler.json` |

## Project Structure

```
├── src/
│   ├── react-app/        # Frontend
│   │   ├── App.tsx       # Page sections and components
│   │   ├── api.ts        # API requests and types
│   │   ├── profile.ts    # Name, role, location, about text, and link preview details
│   │   └── index.css     # Theme and fonts
│   └── worker/
│       ├── index.ts      # Server routes
│       └── og.ts         # Link preview image layout
├── index.html
├── 404.html
├── vite.config.ts
└── wrangler.json         # Cloudflare configuration
```

## Deployment

The `portfolio-worker` backend and `portfolio-bucket` bucket must already exist in your Cloudflare account.

```bash
npx wrangler login
npm run build
npm run deploy
```

To upload files to the live bucket, use the command from [Files](#files) with `--remote` instead of `--local`.

## Acknowledgments

- [Cloudflare's Vite React template](https://github.com/cloudflare/templates/tree/main/vite-react-template)
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) font
- [Rosé Pine Dawn](https://rosepinetheme.com/palette) color palette
