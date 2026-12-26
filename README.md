# info·bible

A calm, fast reader for the four Gospels: Matthew, Mark, Luke and John. As you read, it shows:

- **Where:** a map of the place each passage happens, with the borders and rulers of that time.
- **When:** a timeline that places the passage before or after other events, from Abraham to the destruction of the Second Temple. It shows order and rough distance, not disputed exact dates.
- **What:** a short entry for every person, place, group, term, coin and measure. Click or tap a word to read it.

It is written for all Christians, from an Eastern Orthodox point of view.

It is a static site: no server, no accounts, no tracking. It works on phones and desktops, and aims to meet WCAG 2.2 AA.

## Using it

Everything runs on [Bun](https://bun.sh) 1.5.0.

```sh
bun install
bun run dev        # dev server with hot reload
bun test           # tests
bun check          # type check
bun fmt            # format
bun run build      # static site in dist/
bun run preview    # serve dist/ locally
```

Upload `dist/` to any static host. The app uses hash links (`#/matthew/5/3`, `#/john/4`) and relative asset paths, so it needs no server rewrites and works from a subfolder.

### GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) checks formatting, types and tests, then builds. Pushes to `main` are published to GitHub Pages; pull requests are only checked. One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

## How it is put together

| Path                    | What it holds                                                    |
| ----------------------- | ---------------------------------------------------------------- |
| `data/source/`          | The World English Bible source text (USFM)                       |
| `scripts/build-text.ts` | Turns USFM into `src/data/text/*.json` (`bun run data`)          |
| `scripts/build-geo.ts`  | Clips and simplifies Natural Earth data into `src/data/geo.json` |
| `src/data/entities/`    | Dictionary entries: people, places, terms, money and measures    |
| `src/data/gospels.ts`   | The books of the reader, their order and chapter counts          |
| `src/data/scenes/`      | For each passage: its place, era, year and map zoom              |
| `src/data/eras.ts`      | Historical regions, rulers and labels for each era               |
| `src/data/timeline.ts`  | The anchor events on the timeline                                |
| `src/lib/`              | Logic: linking words, routes, map views, time                    |
| `src/app/`              | The Preact interface                                             |
| `mockups/`              | Static design mockups (`bun mockups/build-reader-mockup.ts`)     |

## Credits

- **Scripture:** the [World English Bible](https://ebible.org/find/details.php?id=engwebp) (the edition that uses "LORD"), from eBible.org. It is in the public domain. "World English Bible" is a trademark of eBible.org: the text is shown unchanged, so the name may be used. Only the book headings are our own wording (such as "The Gospel According to Matthew").
- **Map data:** [Natural Earth](https://www.naturalearthdata.com/) (public domain): coastlines, lakes and rivers.
- **Historical borders:** drawn by hand, with reference to the maps at [knowingthebible.net/bible-maps](https://knowingthebible.net/bible-maps). Those maps were used only as a reference: no image from them is included in this project.
- **Fonts:** [Literata](https://github.com/googlefonts/literata) and [Inter](https://github.com/rsms/inter), both under the SIL Open Font License (see `src/fonts/`).

Ancient borders and early dates are approximate and often debated. The map and timeline are there to give a sense of place and order, not exact claims.

## Search engines and AI assistants

`src/index.html` holds the title, description, structured data and a summary for visitors without JavaScript.
`public/` holds `robots.txt`, `sitemap.xml` and `llms.txt`, which the build copies into `dist/`. Update them
when what the app does changes. Crawlers read `robots.txt` only at the root of a domain, so on
`santerijps.github.io/<project>/` it has no effect.
