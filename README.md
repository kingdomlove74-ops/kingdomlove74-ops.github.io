# Kingdom Love — Portfolio Website

A fast, static portfolio site (HTML, CSS and JavaScript). There's no build step and nothing to install.

## Files
- `index.html`: page structure, the About, Services, Tools and Education text, and the SEO tags
- `content.js`: **edit this to update the site**: projects, videos, experience, contact details and social links
- `styles.css`: design (colours, fonts, layout)
- `app.js`: builds the portfolio, filters, lightbox and video showcase from `content.js`
- `assets/img`: optimised images (WebP), `assets/video`: compressed videos and poster frames
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: site icons

## Preview on your computer
Double-clicking `index.html` works in most browsers. For a preview exactly like the live site, run this from the project folder:
    python3 -m http.server 8000
Then open http://localhost:8000

## Add a new project
1. Export your design as JPG/PNG, about 1080 px wide. Convert it to WebP for speed (for example at squoosh.app) and save two copies in `assets/img/`: the full size (`my-project.webp`) and a smaller one about 640 px wide (`my-project-thumb.webp`).
2. In `content.js`, copy an existing project block inside `projects: [ ... ]` and change the title, image paths, categories and description.
3. Videos: save an MP4 (H.264, 720p is plenty) plus a poster JPG in `assets/video/`, then copy one of the video blocks. Set `orientation` to `"portrait"` or `"landscape"`. Add `featured: true` to show a video large at the top of the Video Showcase. Only one video should be featured.
4. Categories must match the names in the `categories` list exactly. Filter counts update by themselves.

## Update social links
In `content.js`, replace the placeholder `url` values in `social` with your real profile links.

## Publish online (free)
**Netlify (easiest):** go to app.netlify.com/drop and drag the whole project folder onto the page. You'll get a live link in seconds. You can add a custom domain under Domain settings.
**Vercel:** create a free account, choose "Add New → Project", upload or import the folder (Framework preset: Other), then Deploy.
**GitHub Pages:** upload the files to a new repository, then go to Settings → Pages → Deploy from branch → main / root.

## After publishing
In `index.html`, replace every `https://your-domain.com` with your real address. This lets link previews on WhatsApp, LinkedIn and Facebook show `assets/img/og-image.jpg`.
