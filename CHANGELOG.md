# Changes in this upgrade (Kingdom Creatives)

## Brand
- Rebranded from "Kingdom Love" to **Kingdom Creatives**, *Design • Digital • Branding*, using the supplied logo. White and black transparent versions are in `assets/brand/`.
- New palette: black, white and electric blue (#1F4DFF, sampled from the logo). Gold has been removed.
- New typography: Archivo Expanded for headings (it echoes the wide logo lettering) and Inter for text.
- New castle favicon, app icon and link-preview image.

## Animated logo intro (new)
- The Kingdom Creatives animated logo plays full-screen when the site opens. The final logo holds for a moment, then the homepage opens automatically.
- On wide screens the vertical animation is centred on a soft matching backdrop (built into the video file, so it costs no performance). On phones the original vertical animation is used. Nothing is cropped.
- Muted autoplay, with buttons for sound, pause and progress. **Skip intro** is visible and works from the first moment. If the browser blocks autoplay, a Play button appears instead. The Esc key also skips.
- Shown once per browser session. It isn't forced on returning visits or on links to inner pages. Replay it from the footer or with `?intro`.
- The City Gate aerial footage is still in the portfolio as "Abuja Aerial Showcase".

## Homepage
- New headline, description, View portfolio and Contact buttons, and a "Selected work" filmstrip.
- About rewritten for Kingdom Creatives. It keeps the existing biography facts, education and certification count.
- Eight services with icons: Graphic Design, Logo Design, Brand Identity Development, Social Media Management, Digital Marketing, Video Editing and Production, Creative Strategy and Visual Communication.

## Portfolio
- The homepage shows **featured** work only: 6 graphics and 3 videos, each with **View all** buttons.
- Full **Graphic design** and **Video production** galleries, with category filters, a back link and browser Back support. Direct links: `#graphic-design-gallery` and `#video-gallery`.
- Graphics display at their real proportions, so nothing is cropped. They open in a lightbox with arrow keys and swipe.
- Videos load only when played, and only one plays at a time.
- Added 11 new graphic designs and 1 new video (The First Group Dubai promo). Every previous design and video is kept.
- Everything is driven by `content.js`, with `featured: true/false` per project and no limit on the number of projects.

## Experience (corrected)
- Nuel Osilama Global: 2023 – Present. Role: Social Media Manager, Graphic Designer, Media Sales Strategist & Customer Care Representative.
- GetShelters: 2023 – 2026 (role unchanged).
- NetworkiTV: 2023 – 2026. Role: Presenter, Social Media Manager & Graphic Designer.
- Nuel Osilama Leadership Development Academy: 2025 – Present (unchanged).
- The year 2024 no longer appears anywhere on the site.

## Preserved
- Email and WhatsApp links, plus the four verified social links (Facebook, Instagram, LinkedIn and TikTok), unchanged.
- Tools & software, education and certifications.
- The live deployment workflow, which is untouched.

## Navigation and quality
- Home, About, Services, Portfolio (Graphic Design / Video Production) and Contact. Includes a full-screen mobile menu.
- Responsive from 360 px phones to ultrawide monitors, with no horizontal scrolling.
- Lazy-loaded images, WebP format, set image proportions to prevent layout jumps, and no JavaScript libraries.
- Keyboard and screen-reader support: skip link, labelled controls and visible focus. Reduced-motion settings are respected.
