/* ==========================================================================
   KINGDOM CREATIVES — SITE CONTENT
   This is the only file you need to edit to add or change work.

   ADD A GRAPHIC DESIGN
   1. Save the image in assets/img/ (WebP recommended): a full-size copy
      (about 1200px wide) and a small copy (about 640px wide) ending -thumb.
   2. Copy any block in `graphics` below and change the details.
   3. Set featured: true to also show it on the homepage.

   ADD A VIDEO
   1. Save the MP4 (H.264) and a poster JPG in assets/video/.
   2. Copy any block in `videos` and change the details.
      orientation: "portrait" (9:16) or "landscape" (16:9).
   3. Set featured: true to show it on the homepage.

   Fields
   title        project name
   categories   one or more names from the category lists below
   image/thumb  (graphics) full-size and small image paths
   ratio        (graphics, optional) width/height, e.g. "4/5". Prevents layout jumps.
   video/poster (videos) video file and its still image
   client       only when the work was made for that client; otherwise ""
   description  one or two sentences
   featured     true = shown on the homepage as well as in the full gallery
   There is no limit to how many projects you add.
   ========================================================================== */

window.SITE = {
  brand: {
    name: "Kingdom Creatives",
    tagline: "Design • Digital • Branding",
    founder: "Kingdom Love"
  },

  /* ---------- Contact (preserved from the live site) ---------- */
  contact: {
    email: "kingdomlove74@gmail.com",
    whatsappDisplay: "0803 285 8396",
    whatsappIntl: "2348032858396",
    whatsappMessage: "Hello Kingdom Creatives, I saw your portfolio and would like to discuss a project."
  },

  /* Verified profile links supplied by the portfolio owner (unchanged). */
  social: [
    { name: "Facebook",  handle: "Nuel Osilama Global", url: "https://www.facebook.com/share/1G6j1DdrCk/" },
    { name: "Instagram", handle: "Nuel Osilama Global", url: "https://www.instagram.com/nuelosilamaglobal/" },
    { name: "LinkedIn",  handle: "Nuel Osilama Global", url: "https://www.linkedin.com/company/nuelosilamaglobal/" },
    { name: "TikTok",    handle: "Nuel Osilama Global", url: "https://www.tiktok.com/@nuelosilama" }
  ],

  /* ---------- Gallery filter categories (shown in this order) ---------- */
  graphicCategories: [
    "Real Estate Marketing",
    "Social Media Content",
    "Promotional Flyers",
    "Corporate and Event Designs",
    "Marketing Campaigns",
    "Logo Design"
  ],
  videoCategories: [
    "Real Estate Marketing",
    "Marketing Campaigns",
    "Corporate and Event Designs",
    "Social Media Content"
  ],

  /* ---------- Graphic designs ---------- */
  graphics: [
    {
      title: "Trust Beyond Sight",
      categories: ["Real Estate Marketing", "Marketing Campaigns"],
      image: "assets/img/trust-beyond-sight.webp",
      thumb: "assets/img/trust-beyond-sight-thumb.webp",
      ratio: "1022/1280",
      client: "",
      description: "Conceptual real estate poster built around a single striking image: a monochrome sculpted figure with a red blindfold, carrying the message that true value isn't always visible.",
      featured: true
    },
    {
      title: "Step Into the Weekend",
      categories: ["Social Media Content", "Real Estate Marketing"],
      image: "assets/img/step-into-the-weekend.webp",
      thumb: "assets/img/step-into-the-weekend-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global",
      description: "Weekend greeting for a real estate brand: a dramatic low-angle sneaker shot, a flowing red ribbon and sketched architecture in the background.",
      featured: true
    },
    {
      title: "Build Bigger Dreams",
      categories: ["Social Media Content", "Real Estate Marketing"],
      image: "assets/img/build-bigger-dreams-new-week.webp",
      thumb: "assets/img/build-bigger-dreams-new-week-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global",
      description: "New-week post that uses a red crane hook and a sketched construction site to introduce land sales, property development and real estate investment.",
      featured: true
    },
    {
      title: "The December Playhouse",
      categories: ["Promotional Flyers", "Corporate and Event Designs"],
      image: "assets/img/the-december-playhouse.webp",
      thumb: "assets/img/the-december-playhouse-thumb.webp",
      ratio: "1113/1280",
      client: "Oldtime Folks",
      description: "Event flyer for a two-day December picnic and house party: a monochrome portrait with a single green accent, bold condensed type and clearly organised ticket details.",
      featured: true
    },
    {
      title: "Why Limit Your Opportunities to One Country?",
      categories: ["Marketing Campaigns", "Real Estate Marketing"],
      image: "assets/img/dubai-golden-visa-opportunity.webp",
      thumb: "assets/img/dubai-golden-visa-opportunity-thumb.webp",
      ratio: "2/3",
      client: "Nuel Osilama Global × The First Group",
      description: "Dubai property campaign poster that uses a ticket graphic to present residency, family sponsorship, travel and business benefits against the city skyline.",
      featured: true
    },
    {
      title: "Happy New Month — September",
      categories: ["Social Media Content"],
      image: "assets/img/happy-new-month-september.webp",
      thumb: "assets/img/happy-new-month-september-thumb.webp",
      ratio: "4/5",
      client: "",
      description: "Minimal new-month greeting built on a red-and-black isometric step, a ladder and two small figures: a visual metaphor for rising to the next level.",
      featured: true
    },
    {
      title: "Found It. Now Make It Yours",
      categories: ["Real Estate Marketing", "Social Media Content"],
      image: "assets/img/found-it-make-it-yours.webp",
      thumb: "assets/img/found-it-make-it-yours-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global",
      description: "Weekend real estate post showing a home rising out of a leather wallet, surrounded by keys, a calculator and paperwork.",
      featured: false
    },
    {
      title: "Relocate This Christmas",
      categories: ["Marketing Campaigns", "Real Estate Marketing"],
      image: "assets/img/relocate-christmas-vacation-first-group.webp",
      thumb: "assets/img/relocate-christmas-vacation-first-group-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global × The First Group",
      description: "Holiday property campaign that frames a beach destination through an aircraft window, with a clear offer and call to action.",
      featured: false
    },
    {
      title: "Amazing Worship Centre — Logo",
      categories: ["Logo Design"],
      image: "assets/img/amazing-worship-centre-logo.webp",
      thumb: "assets/img/amazing-worship-centre-logo-thumb.webp",
      ratio: "1/1",
      client: "Amazing Worship Centre, Solution Chapel",
      description: "Church logo combining a gold-relief globe, an open Bible, a dove and a cross, with the ministry's motto and scripture reference set around the emblem.",
      featured: false
    },
    {
      title: "ISR 2.0 — Speaker Profile",
      categories: ["Corporate and Event Designs", "Promotional Flyers"],
      image: "assets/img/isr-2-coach-abraham-orukpe-speaker.webp",
      thumb: "assets/img/isr-2-coach-abraham-orukpe-speaker-thumb.webp",
      ratio: "3/4",
      client: "Nuel Osilama Leadership Development Academy",
      description: "Speaker profile for the International School of Real Estate 2.0 masterclass, pairing a portrait with a full biography and the session title.",
      featured: false
    },
    {
      title: "Weekend of Possibilities",
      categories: ["Real Estate Marketing", "Promotional Flyers", "Marketing Campaigns"],
      image: "assets/img/weekend-of-possibilities.webp",
      thumb: "assets/img/weekend-of-possibilities-thumb.webp",
      ratio: "1022/1280",
      client: "Nuel Osilama Global",
      description: "Weekend property promotion pairing a framed apartment building with a site engineer, a red-and-black palette and three clear selling points.",
      featured: false
    },
    {
      title: "Real Estate Makes Life Better",
      categories: ["Real Estate Marketing", "Social Media Content"],
      image: "assets/img/real-estate-makes-life-better.webp",
      thumb: "assets/img/real-estate-makes-life-better-thumb.webp",
      ratio: "1022/1280",
      client: "",
      description: "Weekend real estate post styled as a newspaper front page held in hand, with a brush-stroke headline and investment talking points.",
      featured: false
    },
    {
      title: "International School of Real Estate 2.0 — New Date",
      categories: ["Promotional Flyers", "Corporate and Event Designs", "Real Estate Marketing"],
      image: "assets/img/isr-2-new-date-announcement.webp",
      thumb: "assets/img/isr-2-new-date-announcement-thumb.webp",
      ratio: "1066/1280",
      client: "Nuel Osilama Leadership Development Academy",
      description: "Event announcement flyer for a two-day executive real estate masterclass, organising the new date, venue, time and registration details into a clear hierarchy.",
      featured: false
    },
    {
      title: "Happy New Month — December",
      categories: ["Social Media Content"],
      image: "assets/img/happy-new-month-december.webp",
      thumb: "assets/img/happy-new-month-december-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global",
      description: "Festive new-month post combining a December calendar, a low-angle Santa in white sneakers and a reindeer in a knitted scarf.",
      featured: false
    },
    {
      title: "Nigeria @ 66 — Independence Day",
      categories: ["Corporate and Event Designs", "Social Media Content"],
      image: "assets/img/nigeria-66-independence-day.webp",
      thumb: "assets/img/nigeria-66-independence-day-thumb.webp",
      ratio: "1063/1280",
      client: "Nuel Osilama Global",
      description: "Independence Day corporate greeting combining chrome 3D numerals, the national flag and the company team in green and white.",
      featured: false
    },
    {
      title: "Happy New Week",
      categories: ["Social Media Content", "Real Estate Marketing"],
      image: "assets/img/happy-new-week.webp",
      thumb: "assets/img/happy-new-week-thumb.webp",
      ratio: "4/5",
      client: "Nuel Osilama Global",
      description: "Weekly motivational social post with a high-energy cut-out portrait, bold headline blocks and a real estate call to action.",
      featured: false
    }
  ],

  /* ---------- Videos ---------- */
  videos: [
    {
      title: "The First Group Dubai — Property Promo",
      categories: ["Real Estate Marketing", "Marketing Campaigns"],
      video: "assets/video/first-group-dubai-property-promo.mp4",
      poster: "assets/video/first-group-dubai-property-promo-poster.jpg",
      orientation: "portrait",
      duration: "1:37",
      client: "Nuel Osilama Global × The First Group",
      description: "Vertical property promo combining a presenter walkthrough at a project model, aerial skyline footage, interior tours and the Nigeria roadshow announcement.",
      featured: true
    },
    {
      title: "The Youth Advantage — Event Promo",
      categories: ["Corporate and Event Designs"],
      video: "assets/video/leadership-academy-event-promo.mp4",
      poster: "assets/video/leadership-academy-event-promo-poster.jpg",
      orientation: "landscape",
      duration: "2:42",
      client: "",
      description: "Event promo mixing speaker and audience footage with kinetic typography and glitch transitions, building to a registration call to action.",
      featured: true
    },
    {
      title: "Real Estate Presenter Promo",
      categories: ["Real Estate Marketing", "Social Media Content"],
      video: "assets/video/real-estate-presenter-promo.mp4",
      poster: "assets/video/real-estate-presenter-promo-poster.jpg",
      orientation: "portrait",
      duration: "1:19",
      client: "Nuel Osilama Global",
      description: "Vertical talking-head property promo with kinetic captions, animated explainer graphics and cut-aways to the estate, edited for short-form social.",
      featured: true
    },
    {
      title: "Gluta-Hya Product Showcase",
      categories: ["Marketing Campaigns", "Social Media Content"],
      video: "assets/video/skincare-product-promo.mp4",
      poster: "assets/video/skincare-product-promo-poster.jpg",
      orientation: "landscape",
      duration: "0:30",
      client: "",
      description: "Motion-graphic product showcase that introduces each variant of a skincare range with its own colour panel and sliding transitions.",
      featured: false
    },
    {
      title: "Abuja Aerial Showcase",
      categories: ["Social Media Content"],
      video: "assets/video/abuja-aerial-showcase.mp4",
      poster: "assets/video/abuja-aerial-showcase-poster.jpg",
      orientation: "portrait",
      duration: "0:44",
      client: "",
      description: "Vertical edit of aerial footage of Abuja's landmarks, from the National Stadium to the City Gate, paced from daylight into evening.",
      featured: false
    }
  ],

  /* ---------- Experience (current roles first) ---------- */
  experience: [
    {
      org: "Nuel Osilama Global",
      role: "Social Media Manager, Graphic Designer, Media Sales Strategist & Customer Care Representative",
      period: "2023 – Present"
    },
    {
      org: "Nuel Osilama Leadership Development Academy",
      role: "Social Media Manager & Graphic Designer",
      period: "2025 – Present"
    },
    {
      org: "GetShelters",
      role: "Digital Marketer, Graphic Designer & Customer Care Representative",
      period: "2023 – 2026"
    },
    {
      org: "NetworkiTV",
      role: "Presenter, Social Media Manager & Graphic Designer",
      period: "2023 – 2026"
    }
  ]
};
