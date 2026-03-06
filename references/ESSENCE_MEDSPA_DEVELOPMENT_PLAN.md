# Essence Medspa Website — Complete Development Plan

## Framework Recommendation: Astro + Tailwind CSS

### Why Astro over Next.js for this project

After evaluating both options against the specific needs of Essence Medspa, **Astro + Tailwind CSS is the clear winner**. Here's the thinking:

**The site is 95% static content.** With 80+ service pages, 25+ blog posts, and a handful of core pages, this is a content-heavy site that doesn't need React's client-side hydration, server components, or API routes. Astro ships zero JavaScript by default — every page is pure HTML/CSS until you explicitly opt in. That's a massive SEO and performance advantage.

**Content Collections are built for this exact use case.** Astro's Content Collections give you type-safe markdown management with Zod schemas. Adding a new service or blog post means dropping a `.md` file into a folder. No database. No CMS. No API calls. Claude Code can generate 80 service markdown files in minutes.

**SEO is not negotiable here.** For a local business targeting "Botox Chicago" and "medspa near me," page speed and clean HTML matter enormously. Astro's static output scores 95-100 on Lighthouse out of the box. Next.js can get there, but it requires careful configuration, and the hydration JavaScript always adds weight.

**Where Next.js would win (and why it doesn't matter here):**
- Complex user authentication → Not needed
- Real-time data / dashboards → Not needed
- Heavy client-side interactivity → The site has a carousel and FAQ accordions, easily handled with vanilla JS or Astro islands
- Server-side API routes → Booking goes to Vagaro, contact form can use Netlify Forms

**The one interactive piece — the Concerns carousel and service filtering — uses Astro Islands.** You can drop a React or Preact component into any Astro page with `client:visible` for scroll-triggered hydration. Best of both worlds.

### Final verdict

```
Astro + Tailwind CSS 4 + Vanilla JS (with Preact islands where needed)
├── Static HTML for 95% of pages → Perfect SEO
├── Content Collections for 80+ services and 25+ blog posts → Easy management
├── Islands architecture for carousel/filters → Interactive where needed
├── Built-in sitemap, RSS, image optimization → No extra config
└── Deploy to Netlify with MCP connector → One-click from Claude
```

---

## Design System: "Emerald Luxury"

Derived from the reference homepage and service page HTML files we built. Every component in the site will follow this system.

### Color Tokens

```css
/* Core Emerald */
--emerald-900: #0a2118;   /* Nav, hero backgrounds, footer */
--emerald-800: #0d2e22;   /* Trust bars, secondary backgrounds */
--emerald-700: #11402f;   /* Step numbers, active tabs, buttons */
--emerald-600: #16573f;   /* Pricing accents, icons */
--emerald-500: #1a6b4d;   /* Hero gradients */
--emerald-400: #2d8a66;   /* Hover states, secondary accents */
--emerald-300: #4aad85;   /* Checkmarks, positive indicators */

/* Gold / Champagne */
--gold-500: #b8963e;      /* Primary CTA buttons, badges */
--gold-400: #c9a84e;      /* Links, hover accents */
--gold-300: #d4b96a;      /* Headlines in dark sections, emphasis */
--gold-200: #e0cb8e;      /* Subtle text accents */
--gold-100: #f0e4c3;      /* Light gold backgrounds */

/* Warm Neutrals */
--cream: #faf6ef;          /* Section backgrounds */
--warm-white: #fdfcf9;     /* Page background */
--warm-gray-200: #e8e3da;  /* Borders, dividers */
--warm-gray-500: #8a8178;  /* Body text (secondary) */
--warm-gray-900: #2d2822;  /* Headings, primary text */
```

### Typography

```
Display: Cormorant Garamond (300, 400, 500, 600, 700, italic)
Body:    Outfit (300, 400, 500, 600)
```

### Component Patterns

Every section follows one of two background modes:
1. **Light mode** — cream/warm-white bg, dark text, emerald accents
2. **Dark mode** — emerald-900/800 bg, cream text, gold accents

Sections alternate between modes to create visual rhythm.

---

## Complete Sitemap

```
/                                   → Homepage
/about                              → About Essence Medspa
/contact                            → Contact & Booking page
/concerns                           → All Concerns overview page
/concerns/[slug]                    → Individual concern pages (8 pages)
/services                           → All Services overview
/services/[category]                → Category listing (5 categories)
/services/[category]/[slug]         → Individual service pages (80+ pages)
/blog                               → Blog index
/blog/[category]                    → Blog category pages (5 categories)
/blog/[slug]                        → Individual blog posts (25+ posts)
/gallery                            → Before/After gallery (optional Phase 2)
/sparty                             → SPArty events page
/gift-cards                         → Gift cards (links to Vagaro)
```

**Total pages at launch: ~125+**

---

## Concerns System (New Feature)

This is the "Your Concerns, Our Solutions" section from the reference design. It acts as a bridge between what the client is feeling and which services solve their problem.

### 8 Concern Categories

| # | Concern | Headline | Services Mapped |
|---|---------|----------|-----------------|
| 1 | Hollow Under Eyes & Dark Circles | Look As Awake As You Feel | PRF Under Eyes, PRF Facial, Hydrating Facial |
| 2 | Wrinkles & Fine Lines | Turn Back Time, Naturally | Botox, Juvederm, RF Microneedling, Red Carpet Facial, Firming Facial |
| 3 | Acne Scars & Texture Issues | Your Smoothest Canvas Yet | Microdermabrasion, Custom Peel, Acne Facial, Collagen Induction, Jet Plasma |
| 4 | Dull, Tired-Looking Skin | Reveal Your Inner Glow | Hydrofacial, Oxygen Facial, Brightening Facial, Meso Glow, IV Cosmetic |
| 5 | Stubborn Fat Pockets | Sculpt Your Dream Silhouette | Lipo Sculpt, Meso Contour, Meso Firm |
| 6 | Hair Thinning & Hair Loss | Reclaim Your Crown | Hair Restoration (PRP), Jet Plasma Scalp |
| 7 | Chronic Tension & Muscle Pain | Release, Relax, Restore | Deep Tissue, Hot Stone, Athlete's Massage, Cupping, Thai Herbal |
| 8 | Hyperpigmentation & Dark Spots | Even Out Your Glow | Meso Brightening, Glutathione, Brightening Facial, Custom Peel |

### Concern Content Collection Schema

```typescript
// src/content/config.ts — concerns collection
const concernsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),                    // "Hollow Under Eyes & Dark Circles"
    headline: z.string(),                 // "Look As Awake As You Feel"
    description: z.string(),              // Short description for cards
    icon: z.string(),                     // Icon identifier
    image: z.string(),                    // Hero/card image path
    services: z.array(z.string()),        // Slugs of related services
    order: z.number(),                    // Display order
  }),
});
```

### Concern Page Structure

Each `/concerns/[slug]` page follows this layout:

1. **Hero** — Concern-specific headline, description, image
2. **Understanding Section** — What causes this concern, who experiences it
3. **Our Solutions Grid** — Cards linking to each mapped service with prices
4. **How We Approach It** — The Essence methodology for this concern
5. **FAQ** — Concern-specific questions
6. **Booking CTA** — "Ready to address [concern]?"

### Homepage Integration

The concerns section appears on the homepage as:
- **Desktop**: 3+3+2 card grid (matching the reference design)
- **Mobile**: Horizontal scroll carousel
- Each card links to its `/concerns/[slug]` page
- "View All Concerns" button links to `/concerns`

---

## Content Collections Architecture

### Services Collection

```typescript
const servicesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.enum([
      'advanced-aesthetics',
      'facial-treatments',
      'body-treatments',
      'therapeutic-massage',
      'upgrades'
    ]),
    price: z.string(),                     // "$125" or "Starting at $300"
    priceNumeric: z.number().optional(),   // For sorting/filtering
    duration: z.string().optional(),        // "50 Min"
    shortDescription: z.string(),          // For cards (1-2 sentences)
    tagline: z.string().optional(),        // Hero tagline
    benefits: z.array(z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
    })),
    whatToExpect: z.array(z.object({
      step: z.number(),
      title: z.string(),
      duration: z.string().optional(),
      description: z.string(),
    })).optional(),
    idealFor: z.array(z.string()).optional(),
    notRecommendedFor: z.array(z.string()).optional(),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })),
    relatedServices: z.array(z.string()),  // Slugs
    concerns: z.array(z.string()),         // Which concerns this addresses
    featured: z.boolean().default(false),
    badge: z.string().optional(),          // "Popular", "Hot", "Signature", "New"
    image: z.string().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});
```

### Blog Collection

```typescript
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    category: z.enum([
      'advanced-aesthetics',
      'facial-treatments-peels',
      'massage-body',
      'skincare-wellness',
      'news-events'
    ]),
    primaryKeyword: z.string(),
    author: z.string().default('Essence Medspa'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    relatedServices: z.array(z.string()).optional(),
    relatedPosts: z.array(z.string()).optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});
```

---

## File Structure (Complete)

```
essence-medspa/
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── netlify.toml
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── concerns/
│   │   ├── blog/
│   │   ├── team/
│   │   ├── gallery/
│   │   └── icons/
│   ├── fonts/                        # Self-hosted for performance
│   ├── favicon.svg
│   └── robots.txt
│
├── src/
│   ├── assets/                       # Processed by Astro's image pipeline
│   │   └── images/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro          # Sticky nav with mobile menu
│   │   │   ├── Footer.astro          # Full footer with sitemap
│   │   │   ├── MobileMenu.astro      # Slide-out mobile navigation
│   │   │   └── Breadcrumbs.astro     # Dynamic breadcrumb trail
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.astro            # Homepage hero with orb effects
│   │   │   ├── ServiceHero.astro     # Service page hero (split layout)
│   │   │   ├── ConcernsGrid.astro    # 3+3+2 concern cards layout
│   │   │   ├── ConcernCard.astro     # Individual concern card
│   │   │   ├── ServiceShowcase.astro # Filterable service grid
│   │   │   ├── WhyEssence.astro      # 4-column differentiators
│   │   │   ├── Testimonials.astro    # Horizontal scroll testimonials
│   │   │   ├── BookingCTA.astro      # Reusable CTA section (variants)
│   │   │   ├── TrustBar.astro        # Trust signals strip
│   │   │   ├── PricingCards.astro    # Tiered pricing display
│   │   │   ├── ProcessSteps.astro    # Numbered timeline steps
│   │   │   ├── BenefitsGrid.astro    # 3-column benefit cards
│   │   │   ├── CandidatesSection.astro # Ideal for / Not recommended
│   │   │   ├── FAQAccordion.astro    # Expandable FAQ section
│   │   │   ├── RelatedServices.astro # Related service cards
│   │   │   ├── BlogPreview.astro     # Recent blog posts on homepage
│   │   │   ├── SocialGrid.astro      # Instagram-style grid
│   │   │   ├── ContactInfo.astro     # Address, phone, map
│   │   │   └── ResultsStats.astro    # Number callout stats
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.astro          # Primary, secondary, outline variants
│   │   │   ├── Badge.astro           # Popular, Hot, New, Signature
│   │   │   ├── Card.astro            # Generic card wrapper
│   │   │   ├── ServiceCard.astro     # Service listing card
│   │   │   ├── BlogCard.astro        # Blog post preview card
│   │   │   ├── StarRating.astro      # Google review stars display
│   │   │   ├── SectionHeader.astro   # Eyebrow + title + subtitle
│   │   │   └── Icon.astro            # SVG icon component
│   │   │
│   │   ├── seo/
│   │   │   ├── SEOHead.astro         # Meta tags, OG, canonical
│   │   │   ├── LocalBusinessSchema.astro
│   │   │   ├── ServiceSchema.astro
│   │   │   ├── ArticleSchema.astro
│   │   │   └── FAQSchema.astro
│   │   │
│   │   └── interactive/              # Astro Islands (client-side)
│   │       ├── ConcernsCarousel.tsx  # Preact carousel for mobile
│   │       ├── ServiceFilter.tsx     # Category tab filtering
│   │       └── TestimonialsSlider.tsx # Drag-to-scroll testimonials
│   │
│   ├── content/
│   │   ├── config.ts                 # All collection schemas
│   │   │
│   │   ├── services/
│   │   │   ├── advanced-aesthetics/
│   │   │   │   ├── botox.md
│   │   │   │   ├── prf-facial.md
│   │   │   │   ├── prf-under-eyes.md
│   │   │   │   ├── prp-facial.md
│   │   │   │   ├── vampire-facial.md
│   │   │   │   ├── juvederm.md
│   │   │   │   ├── collagen-induction-therapy.md
│   │   │   │   ├── lipo-sculpt.md
│   │   │   │   ├── meso-brightening.md
│   │   │   │   ├── meso-contour.md
│   │   │   │   ├── meso-firm.md
│   │   │   │   ├── meso-glow.md
│   │   │   │   ├── meso-lift.md
│   │   │   │   ├── glutathione-skin-brightening.md
│   │   │   │   ├── hair-restoration.md
│   │   │   │   ├── hyaluronidase-dissolve.md
│   │   │   │   ├── iv-therapy-cosmetic.md
│   │   │   │   ├── iv-therapy-hydration.md
│   │   │   │   └── iv-therapy-recovery.md
│   │   │   │
│   │   │   ├── facial-treatments/
│   │   │   │   ├── acne-facial.md
│   │   │   │   ├── brightening-facial.md
│   │   │   │   ├── collagen-eye-contour.md
│   │   │   │   ├── custom-facial.md
│   │   │   │   ├── custom-peel.md
│   │   │   │   ├── deep-pore-cleansing.md
│   │   │   │   ├── essence-signature-facelift-facial.md
│   │   │   │   ├── essence-signature-facelift-peel.md
│   │   │   │   ├── firming-facial.md
│   │   │   │   ├── hydrofacial.md
│   │   │   │   ├── hydrating-facial.md
│   │   │   │   ├── jet-plasma-facial.md
│   │   │   │   ├── microdermabrasion-facial.md
│   │   │   │   ├── microdermabrasion-chest.md
│   │   │   │   ├── microdermabrasion-neck.md
│   │   │   │   ├── oxygen-facial.md
│   │   │   │   ├── red-carpet-collagen.md
│   │   │   │   ├── red-carpet-anti-aging.md
│   │   │   │   ├── rf-microneedling.md
│   │   │   │   └── teen-facial.md
│   │   │   │
│   │   │   ├── body-treatments/
│   │   │   │   ├── back-facial.md
│   │   │   │   ├── back-microdermabrasion.md
│   │   │   │   ├── back-stimulator-peel.md
│   │   │   │   ├── body-scrub.md
│   │   │   │   ├── jet-plasma-face-neck.md
│   │   │   │   ├── jet-plasma-neck.md
│   │   │   │   ├── jet-plasma-decollete.md
│   │   │   │   ├── jet-plasma-scalp.md
│   │   │   │   ├── jet-plasma-hand.md
│   │   │   │   ├── jet-plasma-arm.md
│   │   │   │   ├── jet-plasma-breast.md
│   │   │   │   ├── jet-plasma-stomach.md
│   │   │   │   └── jet-plasma-legs-knee.md
│   │   │   │
│   │   │   ├── therapeutic-massage/
│   │   │   │   ├── bamboo-massage.md
│   │   │   │   ├── couples-swedish-massage.md
│   │   │   │   ├── couples-deep-tissue.md
│   │   │   │   ├── cupping-massage.md
│   │   │   │   ├── foot-reflexology.md
│   │   │   │   ├── hot-stone-massage.md
│   │   │   │   ├── prenatal-massage.md
│   │   │   │   ├── deep-tissue-massage.md
│   │   │   │   ├── swedish-massage.md
│   │   │   │   ├── thai-herbal-massage.md
│   │   │   │   ├── athletes-massage.md
│   │   │   │   ├── 4d-face-lifting-massage.md
│   │   │   │   ├── face-lifting-gua-sha.md
│   │   │   │   └── face-lymphatic-drainage.md
│   │   │   │
│   │   │   └── upgrades/
│   │   │       ├── bamboo-suite-upgrade.md
│   │   │       ├── couples-wine-platter.md
│   │   │       ├── couples-wine-platter-bamboo.md
│   │   │       ├── wine-platter-upgrade.md
│   │   │       └── wine-platter-bamboo.md
│   │   │
│   │   ├── concerns/
│   │   │   ├── hollow-under-eyes-dark-circles.md
│   │   │   ├── wrinkles-fine-lines.md
│   │   │   ├── acne-scars-texture.md
│   │   │   ├── dull-tired-skin.md
│   │   │   ├── stubborn-fat-pockets.md
│   │   │   ├── hair-thinning-loss.md
│   │   │   ├── chronic-tension-muscle-pain.md
│   │   │   └── hyperpigmentation-dark-spots.md
│   │   │
│   │   └── blog/
│   │       ├── first-timers-guide-to-botox.md
│   │       ├── botox-vs-fillers.md
│   │       ├── science-behind-vampire-facial.md
│   │       ├── iv-drip-therapy-benefits.md
│   │       ├── non-surgical-hair-restoration.md
│   │       ├── hydrofacial-chicago.md
│   │       ├── best-facial-for-acne.md
│   │       ├── chemical-peel-vs-microdermabrasion.md
│   │       ├── radiofrequency-facial.md
│   │       ├── custom-facial-chicago.md
│   │       ├── deep-tissue-vs-swedish.md
│   │       ├── athletes-massage-recovery.md
│   │       ├── cupping-massage-explained.md
│   │       ├── guide-to-back-facial.md
│   │       ├── pre-vacation-body-scrub-waxing.md
│   │       ├── chicago-winter-skincare-tips.md
│   │       ├── why-skin-loves-vitamin-c.md
│   │       ├── pilates-wellness-menu.md
│   │       ├── foods-for-glowing-skin.md
│   │       ├── host-ultimate-sparty-chicago.md
│   │       ├── meet-the-team.md
│   │       ├── new-service-announcement.md
│   │       ├── first-medspa-visit-consultation.md
│   │       ├── jet-plasma-everything-you-need-to-know.md
│   │       └── prf-vs-prp-whats-the-difference.md
│   │
│   ├── data/
│   │   ├── business.ts               # NAP, hours, social links
│   │   ├── navigation.ts             # Nav structure
│   │   └── testimonials.ts           # Review data
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro          # HTML shell, fonts, global styles
│   │   ├── PageLayout.astro          # Standard page (header/footer)
│   │   ├── ServiceLayout.astro       # Service page template
│   │   ├── BlogLayout.astro          # Blog post template
│   │   └── ConcernLayout.astro       # Concern page template
│   │
│   ├── pages/
│   │   ├── index.astro               # Homepage
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── concerns/
│   │   │   ├── index.astro           # All concerns grid
│   │   │   └── [...slug].astro       # Dynamic concern pages
│   │   ├── services/
│   │   │   ├── index.astro           # All services
│   │   │   ├── [category].astro      # Category listing
│   │   │   └── [...slug].astro       # Dynamic service pages
│   │   ├── blog/
│   │   │   ├── index.astro           # Blog index
│   │   │   ├── [category].astro      # Category listing
│   │   │   └── [...slug].astro       # Dynamic blog posts
│   │   └── 404.astro
│   │
│   ├── styles/
│   │   └── global.css                # Tailwind imports + custom utilities
│   │
│   └── utils/
│       ├── helpers.ts                # Slug generation, formatting
│       ├── seo.ts                    # Meta tag generators
│       └── categories.ts            # Category labels and mappings
│
└── scripts/
    └── generate-service-content.ts   # Script to bulk-generate service .md files
```

---

## Phase-by-Phase Development Plan

### Phase 0: Project Setup (Day 1)
**Execute in Claude Code — one session**

Tasks:
1. Initialize Astro project with TypeScript strict mode
2. Install dependencies: `@astrojs/tailwind`, `@astrojs/sitemap`, `@astrojs/preact`
3. Configure `tailwind.config.mjs` with the full Emerald Luxury design system
4. Set up `global.css` with custom font imports, utility classes, animations
5. Create `src/data/business.ts` with all Essence Medspa business data
6. Create `src/content/config.ts` with all 4 collection schemas
7. Set up `netlify.toml` for deployment
8. Create `BaseLayout.astro` with SEO head, fonts, global schema

Prompt for Claude Code:
```
Read the SKILL.md files for medspa-astro-builder and award-winning-design.
Initialize the Essence Medspa Astro project with the Emerald Luxury design
system. Set up all Content Collections, Tailwind config, and base layout.
Reference the design tokens from the HTML homepage we built.
```

**Deliverables:** Working Astro project that builds and serves locally.

---

### Phase 1: Layout Components (Days 2-3)
**Execute in Claude Code — 1-2 sessions**

Tasks:
1. Build `Header.astro` — Sticky nav, emerald/gold, mobile hamburger
2. Build `MobileMenu.astro` — Full-screen overlay with links
3. Build `Footer.astro` — 4-column grid, social links, contact info
4. Build `Breadcrumbs.astro` — Dynamic breadcrumb trail
5. Build all UI components: `Button.astro`, `Badge.astro`, `ServiceCard.astro`, `BlogCard.astro`, `SectionHeader.astro`, `StarRating.astro`, `Icon.astro`
6. Build `PageLayout.astro` (header + footer wrapper)

Prompt for Claude Code:
```
Build all layout and UI components for Essence Medspa. Use the HTML
homepage file as the exact design reference. Match every color, font,
spacing, and animation. Components should accept props for variants.
```

**Deliverables:** Complete component library, all reusable across pages.

---

### Phase 2: Homepage (Days 3-4)
**Execute in Claude Code — 1 session**

Build `src/pages/index.astro` with these sections in order:
1. **Hero** — Animated orbs, headline "Where Science Meets Radiance", CTAs
2. **Trust Bar** — 4 trust signals
3. **Concerns Grid** — "Your Concerns, Our Solutions" (3+3+2 layout)
4. **Services Showcase** — Filterable grid with category tabs
5. **Why Essence** — 4 differentiator cards
6. **Testimonials** — Horizontal scroll cards with rating badge
7. **Booking CTA** — "Your Transformation Starts Here"
8. **Blog Preview** — Latest 3 blog posts
9. **Social Grid** — Instagram placeholder grid

**Deliverables:** Fully styled, responsive homepage matching the HTML reference.

---

### Phase 3: Core Pages (Days 4-5)
**Execute in Claude Code — 1-2 sessions**

1. **About page** (`/about`)
   - Team section
   - Story/mission
   - Why choose Essence
   - CTA to book consultation

2. **Contact page** (`/contact`)
   - Contact form (Netlify Forms)
   - Google Maps embed
   - Phone, email, address, hours
   - Booking CTA linking to Vagaro

3. **Services index** (`/services`)
   - All 5 category cards
   - Featured services grid
   - "View all" per category

4. **Category pages** (`/services/[category]`)
   - Category description
   - All services in that category as cards
   - Related concerns
   - Booking CTA

5. **Concerns index** (`/concerns`)
   - Full grid of all 8 concerns
   - Introduction text
   - CTA

**Deliverables:** 8+ pages functional and styled.

---

### Phase 4: Dynamic Templates (Days 5-7)
**Execute in Claude Code — 2-3 sessions**

1. **Service page template** (`/services/[...slug].astro`)
   - Matches the Microdermabrasion HTML reference exactly
   - Sections: Hero (split), Trust strip, Benefits, What to Expect, Mid-CTA, Ideal Candidates, Pricing, Results stats, FAQ, Related Services, Final CTA
   - Auto-generates from frontmatter + markdown body
   - Schema markup (Service + FAQ)

2. **Blog post template** (`/blog/[...slug].astro`)
   - Article layout with sidebar
   - Author info, publish date, category
   - Table of contents (auto-generated)
   - Related posts at bottom
   - CTA at end
   - Schema markup (Article)

3. **Concern page template** (`/concerns/[...slug].astro`)
   - Concern hero with specific imagery
   - "Understanding this concern" section
   - Solutions grid (linked services with prices)
   - FAQ section
   - Booking CTA

**Deliverables:** All 3 dynamic templates rendering from markdown content.

---

### Phase 5: Service Content (Days 7-10)
**Execute in Claude Code — 3-5 sessions**

Generate all 80+ service markdown files. For each service:
- Frontmatter with all schema fields populated
- 6 key benefits with titles and descriptions
- 4-step "What to Expect" process
- 5-7 ideal candidate bullet points
- 3-5 "not recommended for" bullet points
- 5-7 FAQs with answers
- 3 related service slugs
- Mapped concerns
- SEO meta title and description

Work in batches:
1. Advanced Aesthetics (19 services)
2. Facial Treatments (20 services)
3. Body Treatments (13 services)
4. Therapeutic Massage (14 services)
5. Upgrades (5 services)

Prompt for Claude Code:
```
Read the service-page-generator, seo-optimized-content, and
human-writing-style skills. Generate all service markdown files for
[category]. Use the service data from infos_services_and_cta_links.txt.
Write benefit-driven, Chicago-localized copy.
```

**Deliverables:** All 80+ service pages live and rendering.

---

### Phase 6: Concern Content (Days 10-11)
**Execute in Claude Code — 1 session**

Generate all 8 concern markdown files with:
- Rich descriptions of each concern
- Connected service recommendations
- Concern-specific FAQs
- Localized Chicago content

**Deliverables:** All 8 concern pages live.

---

### Phase 7: Blog Content (Days 11-15)
**Execute in Claude Code — 3-5 sessions**

Write and publish 25 blog posts following the Recommended Blog Categories document. Each post:
- 1,200-1,800 words
- Primary keyword in title, H1, first 100 words
- 2-4 internal links to service pages
- "Chicago" or neighborhood mentioned 2-3 times
- FAQ section with 3-5 questions
- Strong CTA at end
- Category and tag metadata

Work by category:
1. Advanced Aesthetics: 5 articles
2. Facial Treatments & Peels: 5 articles
3. Massage & Body: 5 articles
4. Skincare & Wellness: 4 articles
5. News & Events: 4 articles
6. Additional SEO-targeted posts: 2 articles

Prompt for Claude Code:
```
Read the seo-blog-writer-local and human-writing-style skills.
Write 5 blog posts for the [category] category. Follow the titles
and keywords from Recommended_Blog_Categories_and_Titles.txt.
Include internal links to relevant service pages.
```

**Deliverables:** 25 blog posts published with full internal linking.

---

### Phase 8: SEO & Performance (Days 15-16)
**Execute in Claude Code — 1-2 sessions**

1. Audit all meta titles and descriptions (unique per page)
2. Verify all H1 tags, heading hierarchy
3. Add alt text to all images
4. Implement LocalBusiness schema sitewide
5. Verify sitemap.xml generation
6. Configure robots.txt
7. Add Open Graph and Twitter Card meta
8. Implement canonical URLs
9. Run Lighthouse audit, fix any issues
10. Optimize images (WebP, lazy loading via Astro's `<Image>`)
11. Verify internal linking (every service links to related services and concerns)
12. Test all Vagaro booking links

**Deliverables:** Lighthouse score 95+, all SEO elements in place.

---

### Phase 9: Testing & Deploy (Days 16-17)
**Execute in Claude Code — 1 session**

1. Cross-browser testing (Chrome, Safari, Firefox, Edge)
2. Mobile responsive testing (iPhone, Android viewport sizes)
3. Test all booking links (Vagaro)
4. Test contact form submission
5. Verify all internal links (no 404s)
6. Deploy to Netlify via MCP connector
7. Configure custom domain
8. Set up SSL
9. Submit sitemap to Google Search Console

**Deliverables:** Live website on production domain.

---

## Claude Code Session Strategy

The most effective way to work with Claude Code on this project:

**Session structure:**
- Each session should have ONE clear objective
- Start each session by referencing the relevant skill(s)
- Provide the HTML reference files as context for design matching
- Work in focused batches (don't try to do everything at once)

**Recommended session flow:**

```
Session 1:  Phase 0 + Phase 1 (Setup + Layout components)
Session 2:  Phase 2 (Homepage)
Session 3:  Phase 3 (Core pages)
Session 4:  Phase 4 (Dynamic templates)
Session 5:  Phase 5a (Service content: Aesthetics + Facials)
Session 6:  Phase 5b (Service content: Body + Massage + Upgrades)
Session 7:  Phase 6 (Concern pages)
Session 8:  Phase 7a (Blog posts: batch 1)
Session 9:  Phase 7b (Blog posts: batch 2)
Session 10: Phase 8 + 9 (SEO audit + Deploy)
```

**Key files to upload to Claude Code project:**
1. `essence-medspa-homepage.html` (design reference)
2. `essence-medspa-microdermabrasion.html` (service page reference)
3. `infos_services_and_cta_links.txt` (service data)
4. `Recommended_Blog_Categories_and_Titles.txt` (blog plan)
5. `IMPLEMENTATION_GUIDE.md` (original plan)
6. This plan document

---

## Skills Needed

### Existing skills (already in project):
- `medspa-astro-builder` — Astro setup and architecture
- `service-page-generator` — Service page structure and copy
- `seo-blog-writer-local` — Blog writing with local SEO
- `seo-optimized-content` — On-page SEO patterns
- `human-writing-style` — Natural, persuasive copy
- `award-winning-design` — Design excellence reference
- `frontend-design` — UI implementation quality

### New skill needed:
- **`essence-design-system`** — The specific Emerald Luxury design tokens, component patterns, animation system, and Tailwind configuration for this project. This skill encodes the exact visual language from the HTML references so Claude Code produces pixel-perfect output on every page without needing the full HTML files as context every time.

---

## Deployment & Post-Launch

### Netlify Configuration

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/404"
  status = 404
```

### Post-Launch Checklist (Week 1)
- [ ] Google Search Console verified and sitemap submitted
- [ ] Google Analytics installed
- [ ] Monitor for crawl errors
- [ ] Test booking flows end-to-end
- [ ] Verify all 80+ service pages indexed
- [ ] Check mobile rendering on real devices
- [ ] Set up Google Business Profile link to website

### Ongoing Content Plan
- 1-2 new blog posts per week
- Update seasonal content quarterly
- Add new services as launched
- Monitor keyword rankings monthly
- Respond to Google reviews
- Update testimonials quarterly

---

## Success Metrics

| Timeframe | Organic Traffic | Keywords Ranking | Booking Rate |
|-----------|----------------|-----------------|--------------|
| Launch    | Baseline       | 0               | Baseline     |
| 3 months  | 500+/month     | 20+ local       | 3-5%         |
| 6 months  | 1,500+/month   | 50+ local       | 5%+          |
| 12 months | 3,000+/month   | 100+ local      | 7%+          |
