# Vishal Warke: portfolio

The site at https://vishalwarke29.github.io/portfolio-latest

- **Experience** (`/experience`): a dated line of jobs, newest first. What was built in a job stays inside that job.
- **Projects** (`/projects`): work done outside a job, in its own deep green room, each with an animation.
- The home page shows both, one after the other, and a ball that rolls with the scroll opens the way from one to the other.
- Pages change with the browser's own view transitions. Browsers without them simply open the next page.
- The highway animation plays a recorded run of the real C++ planner (`public/planner-run.json`). The others are drawings of the idea.

- **Resume:** the link lives in `data/site.ts` (`resume`). `/resume` always forwards to the newest one.

## Built with

Next.js static export, TypeScript, plain CSS and Canvas. No animation library. There is a pause button, and motion stops for people who ask their device for less of it.

## Run it

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static files in out/
```

Pushing to `main` builds and publishes the site with GitHub Actions.

## Add a project

1. Add its slug and text in `data/projects.ts`. Set `at` only when it was built for an employer, and list it under that job in `data/site.ts`.
2. Write its animation in `components/scenes/` and list it in `components/scenes/index.ts`. The build fails until a project has one.
