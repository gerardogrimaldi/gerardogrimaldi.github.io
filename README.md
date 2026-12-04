# gerardogrimaldi.com

Personal showcase site: links to playable projects (TruckSort) and teases what's coming next.

Plain static HTML + CSS, no build step. Mobile first.

```
index.html         page
styles.css         styles
assets/            favicon + project screenshots
CNAME              custom domain for GitHub Pages
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Hosting

GitHub Pages from the repo `gerardogrimaldi/gerardogrimaldi.github.io` (branch `main`, root),
custom domain `gerardogrimaldi.com` (see `CNAME`).

DNS at the domain registrar:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | gerardogrimaldi.github.io |

## Adding a project

Copy the TruckSort `<article class="card card-game">` block in `index.html`, swap the screenshot in
`assets/`, title, text and links. When project #2 ships, replace the "Coming next" card.
