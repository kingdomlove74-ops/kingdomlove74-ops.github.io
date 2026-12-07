/* ==========================================================================
   SITE CONTENT — edit this file to update the portfolio.
   No coding knowledge needed: copy an existing entry, change the text,
   and point it at your new image or video in the assets folder.
   ========================================================================== */

window.SITE = {
  /* ---------- Contact & social ---------- */
  contact: {
    email: "kingdomlove74@gmail.com",
    whatsappDisplay: "0803 285 8396",
    whatsappIntl: "2348032858396", // Nigerian number in international format (no +, no leading 0)
    whatsappMessage: "Hello Kingdom, I saw your portfolio and would like to discuss a project."
  },

  /* Replace each "url" with your real profile link when ready. */
  social: [
    social: [
  {
    name: "Facebook",
    handle: "Nuel Osilama Global",
    url: "https://www.facebook.com/share/1G6j1DdrCk/"
  },
  {
    name: "Instagram",
    handle: "Nuel Osilama Global",
    url: "https://www.instagram.com/nuelosilamaglobal/"
  },
  {
    name: "LinkedIn",
    handle: "Nuel Osilama Global",
    url: "https://www.linkedin.com/company/nuelosilamaglobal/"
  },
  {
    name: "TikTok",
    handle: "Nuel Osilama Global",
    url: "https://www.tiktok.com/@nuelosilama"
  }
],
  ],

  /* ---------- Portfolio filter categories (order shown on the site) ---------- */
  categories: [
    "Graphic Design",
    "Real Estate Marketing",
    "Promotional Flyers",
    "Corporate and Event Designs",
    "Video Editing",
    "Social Media Content",
    "Marketing Campaigns"
  ],

  /* ---------- Portfolio ----------
     type: "image" or "video"
     image: path to full-size image (WebP); thumb: smaller version for the grid
     For videos: video = .mp4 path, poster = still image, orientation = "portrait" or "landscape"
     categories: any of the names above (a project can appear under several)
     client: only fill in when the work was made for that client; leave "" otherwise */
  projects: [
    {
      title: "Trust Beyond Sight",
      type: "image",
      image: "assets/img/trust-beyond-sight.webp",
      thumb: "assets/img/trust-beyond-sight-thumb.webp",
      client: "",
      categories: ["Graphic Design", "Real Estate Marketing", "Marketing Campaigns"],
      description: "Conceptual real estate poster built around a single striking image: a monochrome sculpted figure with a red blindfold, carrying the message that true value isn't always visible."
    },
    {
      title: "Weekend of Possibilities",
      type: "image",
      image: "assets/img/weekend-of-possibilities.webp",
      thumb: "assets/img/weekend-of-possibilities-thumb.webp",
      client: "Nuel Osilama Global",
      categories: ["Real Estate Marketing", "Promotional Flyers", "Marketing Campaigns"],
      description: "Weekend property promotion pairing a framed apartment building with a site engineer, a red-and-black palette and three clear selling points."
    },
    {
      title: "International School of Real Estate 2.0 — New Date",
      type: "image",
      image: "assets/img/isr-2-new-date-announcement.webp",
      thumb: "assets/img/isr-2-new-date-announcement-thumb.webp",
      client: "Nuel Osilama Leadership Development Academy",
      categories: ["Promotional Flyers", "Corporate and Event Designs", "Real Estate Marketing"],
      description: "Event announcement flyer for a two-day executive real estate masterclass, organising the new date, venue, time and registration details into a clear hierarchy."
    },
    {
      title: "Nigeria @ 66 — Independence Day",
      type: "image",
      image: "assets/img/nigeria-66-independence-day.webp",
      thumb: "assets/img/nigeria-66-independence-day-thumb.webp",
      client: "Nuel Osilama Global",
      categories: ["Graphic Design", "Corporate and Event Designs", "Social Media Content"],
      description: "Independence Day corporate greeting combining chrome 3D numerals, the national flag and the company team in green and white."
    },
    {
      title: "Happy New Week",
      type: "image",
      image: "assets/img/happy-new-week.webp",
      thumb: "assets/img/happy-new-week-thumb.webp",
      client: "Nuel Osilama Global",
      categories: ["Social Media Content", "Graphic Design", "Real Estate Marketing"],
      description: "Weekly motivational social post with a high-energy cut-out portrait, bold headline blocks and a real estate call to action."
    },
    {
      title: "Real Estate Presenter Promo",
      type: "video",
      video: "assets/video/real-estate-presenter-promo.mp4",
      poster: "assets/video/real-estate-presenter-promo-poster.jpg",
      orientation: "portrait",
      duration: "1:19",
      client: "Nuel Osilama Global",
      categories: ["Video Editing", "Real Estate Marketing", "Social Media Content"],
      description: "Vertical talking-head property promo with kinetic captions, animated explainer graphics and cut-aways to the estate, edited for short-form social."
    },
    {
      title: "Gluta-Hya Product Showcase",
      type: "video",
      video: "assets/video/skincare-product-promo.mp4",
      poster: "assets/video/skincare-product-promo-poster.jpg",
      orientation: "landscape",
      duration: "0:30",
      client: "",
      categories: ["Video Editing", "Marketing Campaigns", "Social Media Content"],
      description: "Motion-graphic product showcase that introduces each variant of a skincare range with its own colour panel and sliding transitions."
    },
    {
      title: "Abuja Aerial Showcase",
      type: "video",
      video: "assets/video/abuja-aerial-showcase.mp4",
      poster: "assets/video/abuja-aerial-showcase-poster.jpg",
      orientation: "portrait",
      duration: "0:44",
      client: "",
      categories: ["Video Editing", "Social Media Content"],
      description: "Vertical edit of aerial footage of Abuja's landmarks, from the National Stadium to the City Gate, paced from daylight into evening."
    },
    {
      title: "The Youth Advantage — Event Promo",
      type: "video",
      video: "assets/video/leadership-academy-event-promo.mp4",
      poster: "assets/video/leadership-academy-event-promo-poster.jpg",
      orientation: "landscape",
      duration: "2:42",
      client: "",
      categories: ["Video Editing", "Corporate and Event Designs"],
      description: "Event promo mixing speaker and audience footage with kinetic typography and glitch transitions, building to a registration call to action.",
      featured: true // shown large at the top of the Video Showcase
    }
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      org: "Nuel Osilama Leadership Development Academy",
      role: "Social Media Manager & Graphic Designer",
      period: "2025 – Present"
    },
    {
      org: "Nuel Osilama Global",
      role: "Social Media Manager, Graphic Designer & Media Sales Strategist",
      period: "2024 – Present"
    },
    {
      org: "GetShelters",
      role: "Digital Marketer, Graphic Designer & Customer Care Representative",
      period: "2024 – 2026"
    },
    {
      org: "NetworkiTV",
      role: "Presenter & Graphic Designer",
      period: "2024 – 2026"
    }
  ]
};
