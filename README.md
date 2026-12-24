# KernixJS docs

The public documentation site for [KernixJS](https://www.npmjs.com/package/kernixjs) 0.20.14, served by GitHub Pages.

Plain static HTML, CSS and one small script. No build step, no dependencies, no framework: Pages serves these files as they are.

## Files

```text
index.html        overview, install, an AML first page, what works in 0.20.14
vite.html         install KernixJS inside a plain Vite project (verified steps)
guide.html        project layout, request lifecycle, routing, actions,
                  layouts and the index.html shell, CSS imports, sessions,
                  CSRF, error pages, static/hybrid/SPA
cli.html          the six commands and every kernix.config.js key
api.html          every export of kernixjs and its subpaths, plus the types
                  and the error classes
language.html     .js and .kjs, AML, early errors, refused syntax, .kts, decorators
kernix-docs.css   the stylesheet
kernix-docs.js    theme toggle, mobile navigation, copy buttons
```

The site is at <https://ziadalphonso78-cyber.github.io/kernixjs-docs/>.

## Arabic edition

Every page has a full Arabic translation under `ar/`, served at `/ar/`. English is the default; the `EN` / `ع` button in the header of every page switches to the same page in the other language and remembers the choice in `localStorage` (`kernix-lang`). The Arabic pages are `dir="rtl"` with the Cairo webfont, while code blocks and signatures stay left-to-right and are copied verbatim from the English page, so an example can never drift between the two editions.

```text
ar/index.html     ar/guide.html     ar/api.html     ar/language.html     ar/cli.html
```

The RTL rules live in `kernix-docs.css` under `[dir="rtl"]`, and the language switch and its persisted preference are in `kernix-docs.js`. A small inline script in each page's head applies the saved preference before the page paints. When the English text changes, update `ar/` in the same commit.

## Brand assets

`brand/` holds Ziad's processed logo files (`kernixjs-mark.png`, the 96px header copy `kernixjs-mark-96.png`, and `kernixjs-lockup.png`), plus `favicon-32.png` and `apple-touch-icon.png` at the repository root. The header of every page, English and Arabic, uses the mark at 28px (24px under 900px); the mark is transparent and reads on both the light and the dark theme.

## Publishing

Pages is configured for this repository with **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`. Every push to `main` republishes within about a minute.

To change the docs, edit the HTML here and commit. To preview locally:

```bash
python3 -m http.server 8099
# http://localhost:8099/
```

## Keeping it accurate

Every page documents the API of the published package, version 0.20.14. Markup is AML: JSX was removed in 0.11.2, so no page here may show JSX as the way to write a page. Each signature, default, status code and error rule was checked against that version's source, and the examples were run against it. When the framework changes, update the version chip in each page's header, `index.html#status`, `cli.html#config`, `api.html`, and the footer on every page, then re-read the changed module before editing its page.

The framework source stays private; this repository holds the documentation only.
