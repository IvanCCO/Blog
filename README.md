# Ivan Freire’s personal blog

A personal home for an introduction, social links, a short timeline, writing and
books. The home page uses in-page navigation; articles keep their own reading
pages. The former `/about/me` route redirects to the introduction.

## Development

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run lint
```

Follow `AGENTS.MD` for repository-specific command restrictions.

## Content and design

- `posts/`: MDX articles and their frontmatter.
- `public/internal_posts/`: local article images; use optimized WebP assets.
- `app/_data/profile.ts`: social links and timeline.
- `app/_data/books.ts`: book catalog recovered from Git history.
- `/livros` and `/artigos`: complete galleries, linked from the home’s previews.
- `app/Home.tsx` and `app/Home.module.css`: the single-page home.
- `components/BookCard.tsx`: shared book cards for the home and full library.
- Typography: Lora for titles and subtitles, Georgia for reading. Only Lora is
  downloaded; Georgia uses the system serif fallback where unavailable.
- React Grab loads only in development, after hydration so a slow external script
  cannot block the page’s controls.

## Framework

Next.js 16 and React 19 are pinned to stable releases. Contentlayer 0.3 was
replaced with `contentlayer2` / `next-contentlayer2`, preserving the schema,
`.contentlayer/generated` data and MDX files. Dev and build explicitly use Webpack
because the content plugin generates data and watches posts through Webpack
hooks. Do not remove `--webpack` without replacing that integration.

`typecheck` generates content and route types before running TypeScript. Lint uses
the ESLint CLI and flat configuration. Existing React Compiler diagnostics remain
warnings in the affected legacy components; the compiler is not enabled.

The development server allows the current private host `100.81.58.63`. If the
host changes, update `allowedDevOrigins` in `next.config.mjs`.
