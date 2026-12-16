# Ziplime documentation

English documentation for the [Ziplime US web app](https://ziplime.limex.com/home) and the [open-source Python engine](https://github.com/Limex-com/ziplime). The site uses Mintlify.

## Local preview

Use Node.js 22 and the Mintlify CLI.

```sh
npm install -g mint
mint dev
```

Open [localhost:3000](http://localhost:3000). Check the homepage, web quickstart, Python example, and navigation in dark and light modes at desktop and mobile widths.

## Content

- `docs.json` defines navigation, links, colors, and the supplied `ziplime.svg` logo. `favicon.svg` uses the square mark.
- `index.mdx`, `home.css`, `snippets/QuickFind.jsx`, and `snippets/SignalChart.jsx` define the landing page. Quick Find uses links from the homepage and a list of Python methods. Keep their anchors in sync with the reference pages. The chart uses synthetic daily closes. Its first 50 observations provide history for the visible 80 days.
- `styles.css` styles the shared navbar and article pages.
- `guide/` covers the hosted app. `language/` documents local Python and migration. Label examples by environment and keep local imports out of web prompts.
- `guide/mcp/` covers the hosted US server and browser OAuth. Keep its setup separate from the local stdio server in `language/introduction/local-mcp.mdx`.
- The homepage, web quickstart, MCP walkthrough, and `language/strategy-language/first-strategy.mdx` use the same AAPL rule. The average excludes the current close. Check the code, chart, and example values together after a change.
- `.mintignore` excludes unused starter pages and out-of-scope event content.

## Check changes

```sh
mint validate
mint broken-links
```

Check the links to the app, anchor links, mobile sidebar, and chart controls in the local preview before publishing.
