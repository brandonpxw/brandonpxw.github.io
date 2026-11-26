# brandonpxw.github.io

My portfolio: [brandonpxw.github.io](https://brandonpxw.github.io/).

It's built by GitHub Pages with Jekyll, so there's nothing to build or install. Push to `main` and the site updates in a minute or two.

## Adding a note

1. Copy `_drafts/note-template.md` into `_posts/`.
2. Rename it `YYYY-MM-DD-short-title.md`.
3. Write it in Markdown and push. It appears on the notes page automatically.

Unfinished notes can stay in `_drafts/`; they're never published.

## Adding a project

1. Add it to the top of `_data/projects.yml` (title, one-line description, `group`: `personal`, `sit` or `nyp`, and its page link). The homepage list, filter counts and prev/next links update from this.
2. Copy one of the pages in `portfolioPages/` and change its front matter and sections. Screenshots go in `images/portfolio/`.

## Where things are

| Path | What it is |
| --- | --- |
| `_layouts/default.html` | Menu, footer and page setup shared by every page |
| `_layouts/project.html` | Project page layout |
| `_layouts/note.html` | Note page layout |
| `css/site.css` | All the styles |
| `js/site.js` | Homepage project filter |
| `images/resume.pdf` | The resume shown on the resume page |
