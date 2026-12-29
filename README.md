# Vishal Warke: portfolio

The site at https://vishalwarke29.github.io/portfolio-latest

One long scroll, drawn with 60,000 dots of ink. Scrolling blows the dots off one drawing and settles them into the next: a T-shirt for the try-on platform, a sound wave for the legal audio engine, a car for the highway planner. Each drawing also acts out what it is.

- **Work, Projects, Education and Contact** are separate chapters. What was built in a job stays with that job. The page floods with ink for the projects.
- Scrolling is the browser's own. The ink follows it, forwards and backwards.
- Hold a drawing to scatter it, drag to spin it, move the mouse through it.
- There is a Pause button. Motion stops for people who ask their device for less of it, and every word, link and button works without the ink.
- Old addresses (`/experience/...`, `/projects/...`) forward to the right place on the page.
- **Resume:** the link lives in `data/site.ts` (`resume`). `/resume` always forwards to the newest one.

## Built with

Next.js static export, TypeScript, plain CSS and WebGL2. No animation library.

| Where | What |
|---|---|
| `lib/ink/shapes.js` | Every drawing as a flat shape |
| `lib/ink/grains.js` | Turns a shape or a word into dots |
| `lib/ink/shaders.js` | Moves the dots: the travel between drawings and what each drawing does |
| `lib/ink/engine.js` | Ties it to the scroll, the mouse and the menu |

## Run it

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static files in out/
```

Pushing to `main` builds and publishes the site with GitHub Actions.

## Add a project

1. Add its slug and text in `data/projects.ts`. Set `at` only when it was built for an employer, and list it under that job in `data/site.ts`.
2. Give it a drawing and a pair of inks in `data/ink.ts`. The build fails until a project has one.
