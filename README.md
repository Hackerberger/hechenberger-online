# hechenberger.online

My personal portfolio website, live at **[hechenberger.online](https://hechenberger.online)**.

## Tech stack

- [Nuxt 4](https://nuxt.com) with static site generation
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- [Paper UI](https://www.npmjs.com/package/@paper-ui/nuxt) components
- [`@nuxt/fonts`](https://fonts.nuxt.com) to self-host all fonts, with no requests to third-party font CDNs
- Hosted on [Netlify](https://www.netlify.com)

Paper UI ships with Tailwind 3 and loads its fonts from Google Fonts. A small local module,
[`modules/paper-ui-tailwind-v4.ts`](modules/paper-ui-tailwind-v4.ts), strips both so the
project runs on Tailwind 4 and makes no third-party requests.

## Development

Requires Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install    # install dependencies
pnpm dev        # dev server on http://localhost:3000
pnpm lint       # ESLint
pnpm typecheck  # vue-tsc
pnpm generate   # build the static site into .output/public
pnpm preview    # preview the production build
```

## License

The source code is licensed under the [MIT License](LICENSE).
The site's content (texts, images and personal information) is **not** covered by that
license: © Lukas Hechenberger, all rights reserved.
