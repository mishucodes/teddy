# Teddy

A tiny programming language that compiles to JavaScript, plus a playground and docs site for it.
Live at https://try-teddy.vercel.app; Vercel deploys every push to `main`.

The global `~/.claude/CLAUDE.md` applies here too. This file only adds what is specific to Teddy.

## The language code stays as written

`src/lib/lexer.ts`, `src/lib/parser.ts` and `src/lib/transpiler.ts` are the original language from 2025.
Don't critique, refactor or "fix" them, and leave their lint errors alone. Changes are fine only when asked
for (such as renaming a keyword) or when they are type-only and keep the output identical. Work around
language quirks in the UI instead.

Quirks to know when writing Teddy examples:

- Each binding needs its own `suppose`, even after a comma: `suppose a -> 1, suppose b -> 2;`.
  Without it, the rest of the line is dropped silently.
- String values in a top-level object keep their quotes (`{name: "john"}` prints `"john"`), so keep
  objects out of `print` in examples.
- Always run a new example through the compiler before shipping it.

Keywords are `if`, `otherwiseIf` and `otherwise`.

## Content that must stay in sync

- `README.md` repeats the docs page: the About text, the guide example and the guide tables. Change
  `src/components/docs-page/*` or `src/content/docs-page/guide.ts`, and update the README to match.
- The playground program lives in `src/content/landing-page/sample-source.ts`.
- `SITE_URL` in `src/constants/site.ts`, `public/robots.txt` and `public/sitemap.xml` change together.
- Contact links live in `src/constants/contact.ts`. The repo is public: never add a phone number.

## How things work

- The playground compiles and runs code in a Web Worker (`src/lib/run-in-worker.ts`) and stops it after
  2 seconds, because bad Teddy code can run forever.
- JS output is highlighted with `@tanstack/highlight` (JS language only). Its colour rules (`--th-*`) are
  written by hand in `src/styles.css`. Its base CSS is left out on purpose: it adds its own padding,
  background and horizontal scrollbar, which clash with the output panel and its keyboard scrolling.
- Every colour comes from the CSS variables in `src/styles.css` (soft neutral greys, light and dark).
  A `.prose` block there points the docs page's typography plugin at the same variables. Keep text and
  code colours at 4.5:1 contrast or more on both the page and card backgrounds.

## Conventions

- Package manager is npm (`package-lock.json`).
- Existing component files are PascalCase, unlike the global kebab-case rule. Don't rename them unasked;
  ask which casing to use for new components.
- The README uses lines with a single space as blank lines; keep that style. Link reference definitions
  at the bottom need a blank line before them, or they stop working.
- If the dev server can't resolve a newly installed package, Vite's dependency cache is stale:
  run `npx vite dev --force` once.
