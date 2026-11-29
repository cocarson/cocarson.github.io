# carsoncovell.com

Personal site and blog. Astro, set in iA Writer Mono and Quattro.

## Run it

```bash
nvm use        # Node 24
npm install
npm run dev    # http://localhost:4321
npm run build  # static site in dist/
```

## Edit the home page

The bio and links live in `src/site.ts`.

## Write a post

Make a folder in `src/content/blog/`. The folder name is the URL: `src/content/blog/mud-season/` becomes `/blog/mud-season`. Put the post in `index.md` (or `index.mdx` if it uses photo layouts) with its images beside it.

```yaml
---
title: Mud season
date: 2026-12-29
summary: One line shown on the blog index.
draft: true            # optional: only shows in `npm run dev`
cover: ./images/a.jpg  # optional: photo above the post
coverAlt: Describe it
thumbs:                # optional: thumbnail strip on the index (up to 4)
  - ./images/a.jpg
photoCount: 14         # optional: "14 photos" on the post and index
gapNote: Moved, etc.   # optional: what happened since the last post, shown on the index after a gap of a year or more
---
```

Footnotes use Markdown footnote syntax: `text[^1]` in the post, and `[^1]: The note.` at the bottom.

An author's note (who wrote or edited the post) is a blockquote as the very last thing in the post, before any footnotes: `> This post was written by…`. It renders small and gray under a short rule. A blockquote anywhere else stays a normal quote.

### Photo layouts (MDX)

Import the layouts and images at the top of `index.mdx`:

```mdx
import Figure from '../../../components/gallery/Figure.astro';
import Pair from '../../../components/gallery/Pair.astro';
import Row from '../../../components/gallery/Row.astro';
import Mosaic from '../../../components/gallery/Mosaic.astro';
import Sheet from '../../../components/gallery/Sheet.astro';
import a from './images/a.jpg';
import b from './images/b.jpg';
```

| Layout | Use |
| --- | --- |
| `<Figure src={a} alt="…" caption="…" />` | One photo at text width. `size="wide"`, `size="page"` (panorama) or `size="bleed"` (edge to edge) for bigger. Add `framed` for a thin border around screenshots. |
| `<Pair images={[{ src: a, alt: '…' }, { src: b, alt: '…' }]} caption="…" />` | Two side by side, cropped 4:5. Change with `aspect="3 / 2"`. |
| `<Row images={[…three…]} />` | Three in a row, cropped square. |
| `<Mosaic images={[large, small, small]} />` | One large photo, two small ones stacked beside it. |
| `<Sheet images={[…]} />` | Contact sheet grid; each frame links to the full-size photo. |

## Sharing and search

Every page gets a description, a canonical URL, Open Graph and Twitter card tags, and schema.org structured data (`src/layouts/Base.astro`). Share images are drawn at build time in iA Writer from each post's title, summary and date (`src/lib/og.ts`, served at `/og/…png`), so a new post gets one automatically. `sitemap-index.xml` and `robots.txt` are generated too.

## Deploy

Pushing to `master` on `cocarson/cocarson.github.io` builds and deploys to GitHub Pages with `.github/workflows/deploy.yml`. `public/CNAME` keeps the custom domain.

## Fonts

iA Writer Mono and Quattro from [iaolo/iA-Fonts](https://github.com/iaolo/iA-Fonts), SIL Open Font License (`public/fonts/LICENSE.md`).
