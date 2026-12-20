# Maintaining rubenschlonsak.com

The site is static. GitHub Pages serves the committed HTML, CSS, JS and media from the repository root. The site uses the existing domain in `CNAME`.

## Updating papers, teaching and service

1. Edit `content.js`. Copy a similar record and keep published slugs stable. `year` is the event year used by the archive. `published` contains the citation date as `[year, month, day]` or `[year]`. Use the DOI without its URL prefix or provide an HTTPS paper link in `pdf`.
2. Run `node build.js` in the repository root with Node.js 20 or newer. This writes the homepage, paper pages, SVG icon, sitemap and robots file. The build uses only Node.js built-ins.
3. Preview with `python -m http.server 4717 --bind 127.0.0.1` and open [the local homepage](http://127.0.0.1:4717/). The copy-link controls deliberately use the public canonical URLs.
4. Commit the regenerated files with the source changes. If retiring a paper, check for inbound links and decide what to do with its previous HTML and sharing image. The build does not delete files.

## Layout and artwork

- `build.js` contains the HTML templates, metadata and profile links. `site.css` and `fonts.css` provide the design. `site.js` handles navigation, search and copy controls.
- `motion.js` draws an illustrative signal for each movement. It uses no participant data or device sensors.
- The three AI-generated concept illustrations in `pics/research/` represent themes. Each featured paper retains its original thumbnail on its detail page. The portrait uses `pics/self_bw.jpeg` unchanged.
- The homepage shows one paper per `feature.art` value, in the order defined in `research()`. Move the entire feature object when changing a selection.

## Refreshing share cards

With the local preview running, use the following commands in another terminal. They render the local pages in Chrome, write the JPEGs to `pics/share/` and update the social metadata. Without a card, a new paper uses its thumbnail.

```sh
npx --yes --package @playwright/cli playwright-cli --session=cards open http://127.0.0.1:4717/ --browser=chrome
npx --yes --package @playwright/cli playwright-cli --session=cards run-code --filename=_tools/social.js
npx --yes --package @playwright/cli playwright-cli --session=cards close
node build.js
```
