# Ravi Shah — personal site

Static site (no build step) inspired by
[jozhang97.github.io](https://github.com/jozhang97/jozhang97.github.io).
**Dark theme by default** with a light/dark toggle (top-right, remembered via
`localStorage`).

## Run locally

Any static server works. From this directory:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly via `file://`
also works since everything is client-side.)

## Structure

```
index.html            Home: profile, bio, selected publications
publications.html     Full publications list
assets/
  style.css           Theme tokens (dark default + light override) and layout
  theme.js            Light/dark toggle
  publications.js     Publication data + renderer  <-- edit this to add papers
  profile.svg         Placeholder avatar (replace with a real photo)
  pub-placeholder.svg Placeholder figure for papers without a thumbnail
```

## To finish (TODOs)

- **Bio**: edit the `.bio` paragraphs in `index.html`.
- **Title/affiliation**: edit the `.subtitle` in `index.html`.
- **Photo**: drop a real image in `assets/` and point `.profile-photo` `src` at it.
- **Publications**: edit `assets/publications.js` — add paper/code/project links
  and per-paper thumbnails. Wrap your name in `<span class="me">Ravi Shah</span>`
  to highlight it.

## Deploy to GitHub Pages

Push to a repo named `RaviShah1.github.io` (or enable Pages on any repo) with
these files at the root. No Jekyll config needed.
```
