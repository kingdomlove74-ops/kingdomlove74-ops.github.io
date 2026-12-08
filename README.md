# Kingdom Creatives — Website

Design • Digital • Branding

A fast, static website (HTML, CSS and plain JavaScript). There's no framework, no build step and nothing to install.

## Preview it on your computer

1. Unzip the project.
2. Open a terminal in the project folder and run:
   `python3 preview-server.py` (on Windows: `python preview-server.py`)
3. Open http://localhost:8000

Double-clicking `index.html` also works in most browsers. The preview server matches GitHub Pages more closely, because it lets you scrub through videos.

The intro plays once per browser session. To watch it again, use **Replay intro** in the footer, or open http://localhost:8000/?intro

## Files and folders

| Path | What it is |
|---|---|
| `content.js` | **The file you edit**: graphics, videos, featured picks, experience, contact and social links |
| `index.html` | Page structure and fixed text (About, Services, Tools, Education) |
| `styles.css` | Design |
| `app.js` | Intro, galleries, filters, lightbox, video player and navigation (no need to edit) |
| `assets/brand/` | Kingdom Creatives logo (white and black, with and without tagline) |
| `assets/intro/` | Animated logo intro: landscape and portrait versions, plus poster images |
| `assets/img/` | Graphic designs: full size, plus `-thumb` small copies |
| `assets/video/` | Portfolio videos and their poster images |
| `preview-server.py` | Local preview server |
| `deploy/` | Optional workflow, used only when you approve going live (see DEPLOY.md) |
| `.github/workflows/deploy.yml` | Your **current** live deployment, unchanged |

## Add a graphic design

1. Export the design (JPG/PNG) and convert it to WebP, for example at squoosh.app. Save two copies in `assets/img/`:
   - `my-design.webp`: about 1200 px wide
   - `my-design-thumb.webp`: about 640 px wide
2. In `content.js`, copy any block inside `graphics: [ ... ]` and change the details:

```js
{
  title: "My New Design",
  categories: ["Social Media Content"],
  image: "assets/img/my-design.webp",
  thumb: "assets/img/my-design-thumb.webp",
  ratio: "4/5",            // width/height of the design (optional)
  client: "Client Name",   // or "" if none
  description: "One or two sentences about the design.",
  featured: false          // true = also show on the homepage
}
```

## Add a video

1. Export as MP4 (H.264, 720p is plenty) and keep each file under 25 MB if you upload through the GitHub website. Save it and a poster JPG (one still frame) in `assets/video/`.
2. Copy a block inside `videos: [ ... ]` and set `orientation` to `"portrait"` (9:16) or `"landscape"` (16:9).

## Choose featured work

Set `featured: true` or `featured: false` on any project. Featured graphics appear in the homepage filmstrip and the Featured Graphic Design section. Featured videos appear in Featured Video Production. Everything always appears in the full galleries. There's no limit on numbers. Three or six featured items fill whole rows best.

Categories for the gallery filters are listed in `graphicCategories` and `videoCategories` in `content.js`. A filter only appears once at least one project uses it.
