# portfolio-marsha

My portfolio: projects, articles, experience and achievements. Live at https://portfolio-marsha.vercel.app.

Built with Next.js and the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template by Once UI.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000. Before you push, run `npm run build`.

## Change the content

| What | Where |
|---|---|
| Home, About and Achievements | `src/app/resources/content.js` |
| Page switches, theme and time zone | `src/app/resources/config.js` |
| Projects | One `.mdx` file each in `src/app/[locale]/work/projects/en` |
| Articles | One `.mdx` file each in `src/app/[locale]/blog/posts/en` |
| Pictures | `public/images` |

- `featured: true` in a project shows it on Home. The Work page groups projects by `tag`.
- Translation is off (`i18n` in `config.js`), but the browser still receives `messages/en.json`. Keep private details out of it.

## Publish

Vercel makes a preview for every branch and publishes `main`. It refuses to deploy `next-mdx-remote` 5 because of CVE-2026-0969, so stay on version 6 or newer.

## License

The template is CC BY-NC 4.0: no commercial use, and credit Once UI. See `LICENSE`.
