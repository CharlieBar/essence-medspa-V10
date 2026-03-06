---
name: essence-design-system
description: The complete design system for Essence Medspa & Wellness Center website. Contains all design tokens (colors, typography, spacing, animations), Tailwind CSS configuration, component patterns, section layouts, and the exact visual language used across the site. Use this skill EVERY TIME you build or modify any page, component, or section for the Essence Medspa website — including service pages, blog posts, concern pages, homepage sections, or any UI element. This ensures pixel-perfect consistency across 100+ pages. Also use when debugging styling issues or when asked to match the Essence Medspa design.
---

# Essence Medspa Design System — "Emerald Luxury"

This is the single source of truth for every visual decision on the Essence Medspa website. Read this before building or modifying any component.

## Design Philosophy

The Essence brand sits at the intersection of **medical authority** and **spa luxury**. The visual language uses deep emerald greens (trust, nature, wellness) paired with champagne gold (luxury, warmth, premium). Every section alternates between dark (emerald) and light (cream) modes to create rhythm.

Key principles:
- **Cinematic, not corporate** — No generic blue/white layouts
- **Generous space** — Luxury feels spacious, not cramped
- **Typography-driven** — Cormorant Garamond headlines create instant elegance
- **Gold as the action color** — Every CTA uses gold-500
- **Emerald as the trust color** — Dark sections feel authoritative, not heavy
- **Cream, never pure white** — Warm tones throughout, never sterile

## Reference Files

Read these for implementation details:

- `references/tailwind-config.md` — Complete Tailwind configuration with all tokens
- `references/components.md` — Every component pattern with exact classes and structure

---

## Tailwind Config (Quick Reference)

The full config is in `references/tailwind-config.md`. Key tokens:

### Colors
```
emerald-900: #0a2118    (nav, hero, footer backgrounds)
emerald-800: #0d2e22    (trust bars, secondary dark bg)
emerald-700: #11402f    (buttons, step numbers, active states)
emerald-600: #16573f    (pricing accents, icons)
gold-500:    #b8963e    (PRIMARY CTA, badges, links)
gold-400:    #c9a84e    (hover accents)
gold-300:    #d4b96a    (headlines in dark sections, italic emphasis)
cream:       #faf6ef    (light section backgrounds)
warm-white:  #fdfcf9    (page background)
warm-gray-200: #e8e3da  (borders)
warm-gray-500: #8a8178  (body text secondary)
warm-gray-900: #2d2822  (headings, primary text)
```

### Typography
```
font-display: 'Cormorant Garamond' — All headings, prices, testimonials
font-body:    'Outfit' — Body text, buttons, labels, navigation
```

### Font Scale
```
Hero title:    clamp(2.8rem, 6vw, 5rem)   font-display weight-300
Section title: clamp(2rem, 4vw, 3.2rem)    font-display weight-400
Service title: clamp(2.4rem, 5vw, 3.8rem)  font-display weight-400
Card title:    1.25-1.5rem                  font-display weight-500
Body:          0.85-1.05rem                 font-body weight-300/400
Eyebrow:       0.72rem                      font-body weight-500 tracking-[0.25em] uppercase
Button:        0.82-0.85rem                 font-body weight-500 tracking-[0.1em] uppercase
Price:         1.2-2.8rem                   font-display weight-600
```

### Border Radius
```
sm: 8px    (small elements, tags)
md: 16px   (FAQ items, inputs)
lg: 24px   (cards, concern cards, benefit cards)
xl: 32px   (hero images, large visuals)
full: 9999px (buttons, badges, pills)
```

### Easing
```
smooth:   cubic-bezier(0.25, 0.1, 0.25, 1)     — Default for everything
dramatic: cubic-bezier(0.16, 1, 0.3, 1)         — Hero text reveals
bounce:   cubic-bezier(0.34, 1.56, 0.64, 1)     — Playful hover states
```

---

## Section Background Pattern

Sections MUST alternate between dark and light modes:

```
Hero          → DARK  (emerald-900)
Trust Bar     → DARK  (emerald-800)
Concerns      → DARK  (emerald-900 with gradient overlays)
Services      → LIGHT (cream)
Why Essence   → LIGHT (warm-white)
Testimonials  → DARK  (emerald-800)
Booking CTA   → LIGHT (cream)
Blog Preview  → LIGHT (warm-white)
Social Grid   → LIGHT (warm-white)
Footer        → DARK  (emerald-900)
```

On service pages:
```
Breadcrumbs   → DARK  (emerald-900)
Service Hero  → DARK  (emerald-900)
Trust Strip   → DARK  (emerald-800)
Benefits      → LIGHT (cream)
What to Expect→ LIGHT (warm-white)
Mid CTA       → DARK  (emerald-800/700 gradient)
Candidates    → DARK  (emerald-900)
Pricing       → LIGHT (cream)
Results Stats → LIGHT (warm-white)
FAQ           → LIGHT (cream)
Related       → LIGHT (warm-white)
Final CTA     → DARK  (emerald-900)
```

---

## Button System

### Primary CTA (Gold)
```
bg-gold-500 text-emerald-900 font-medium text-[0.85rem]
tracking-[0.12em] uppercase rounded-full
px-9 py-4
hover: bg-gold-300 -translate-y-[3px] shadow-[0_12px_35px_rgba(184,150,62,0.35)]
```
Used for: Book Now, Book Your Treatment, primary actions

### Secondary (Outline Light — dark backgrounds)
```
text-cream border border-cream/20 rounded-full
px-8 py-4 text-[0.85rem] tracking-[0.08em]
hover: border-gold-400 text-gold-300 bg-gold-500/5
```
Used for: Learn More, Explore Services, secondary actions on dark bg

### Dark Button (light backgrounds)
```
bg-emerald-800 text-cream rounded-full
px-9 py-4 font-medium text-[0.85rem]
tracking-[0.1em] uppercase
hover: bg-emerald-700 -translate-y-0.5 shadow-lg
```
Used for: View All Services, Call CTA on light backgrounds

### Card Link (inline)
```
text-gold-500 text-[0.75rem] font-medium tracking-[0.08em] uppercase
inline-flex items-center gap-1.5
hover: gap-3 (arrow slides right)
```

---

## Card Patterns

### Service Card
```
bg-warm-white border border-warm-gray-200 rounded-3xl overflow-hidden
hover: -translate-y-2 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border-gold-300
transition duration-400 ease-smooth
```

### Concern Card (dark bg)
```
relative rounded-3xl overflow-hidden min-h-[280px]
background-image with overlay gradient (black 75% at bottom to 10% at top)
hover: -translate-y-1.5 shadow-[0_25px_50px_rgba(0,0,0,0.3)]
image: hover scale-105
```

### Benefit Card (light bg)
```
bg-warm-white border border-warm-gray-200 rounded-3xl p-8
top-border accent: 3px gradient emerald→gold, scaleX(0)→scaleX(1) on hover
hover: -translate-y-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.06)] border-gold-200
```

### Testimonial Card (dark bg)
```
bg-cream/4 border border-cream/8 rounded-3xl p-8
backdrop-blur-sm
hover: bg-cream/8 border-gold-500/20 -translate-y-1
```

---

## Section Header Pattern

Always use this consistent structure:

```astro
<div class="text-center">
  <p class="text-[0.72rem] font-medium tracking-[0.25em] uppercase text-gold-500 mb-3">
    {eyebrow}
  </p>
  <h2 class="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-tight text-warm-gray-900 mb-4">
    {title}
  </h2>
  <p class="text-base font-light text-warm-gray-500 max-w-[560px] mx-auto leading-relaxed">
    {subtitle}
  </p>
</div>
```

On dark backgrounds, swap: `text-cream` for title, `text-cream/60` for subtitle, `text-gold-300` for eyebrow.

---

## Animation System

### Scroll Reveal (IntersectionObserver)
All sections use this pattern:
```css
.anim {
  opacity: 0;
  transform: translateY(35px);
  transition: opacity 0.7s ease-smooth, transform 0.7s ease-smooth;
}
.anim.visible { opacity: 1; transform: translateY(0); }
.anim.d1 { transition-delay: 0.1s; }
.anim.d2 { transition-delay: 0.2s; }
.anim.d3 { transition-delay: 0.3s; }
.anim.d4 { transition-delay: 0.4s; }
```

### Hero Title Reveal
Each line uses clip/overflow hidden with translateY(100%) → translateY(0):
```css
.line { display: block; overflow: hidden; }
.line-inner {
  display: block; opacity: 0; transform: translateY(100%);
  animation: lineReveal 0.9s ease-dramatic forwards;
}
```
Stagger delays: 1.5s, 1.65s, 1.8s for 3 lines.

### Card Hover
```
transform: translateY(-6px) to translateY(-8px)
box-shadow grows from none to large
border-color shifts to gold-300 or gold-200
transition: all 0.4s ease-smooth
```

### Arrow Slide
Links with arrows increase gap on hover:
```
gap: 0.4rem → 0.7rem on hover
transition: gap 0.3s ease-smooth
```

### Hero Orbs (homepage only)
3 blurred radial-gradient circles with slow floating animation:
```css
@keyframes orbFloat {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
  100% { transform: translate(10px, -10px) scale(1.05); }
}
```
Also respond to mousemove for subtle parallax.

---

## Business Data Constants

Always use these exact values:

```typescript
export const business = {
  name: "Essence Medspa & Wellness Center",
  phone: "(773) 763-1212",
  phoneRaw: "7737631212",
  email: "keepcalm@essence-medspa.com",
  address: {
    street: "6413 N Kinzua Ave",
    city: "Chicago",
    state: "IL",
    zip: "60646",
    full: "6413 N Kinzua Ave, Chicago, IL 60646",
  },
  rating: "4.9",
  reviewCount: "463",
  bookingUrl: "https://www.vagaro.com/essencemedspaandwellnesscenter/book-now",
  servicesUrl: "https://www.vagaro.com/essencemedspaandwellnesscenter/services",
  productsUrl: "https://www.vagaro.com/essencemedspaandwellnesscenter/products",
  social: {
    instagram: "https://www.instagram.com/essencechicago/",
    facebook: "https://www.facebook.com/essencemedspainchicago",
    tiktok: "https://www.tiktok.com/@essencechicago",
  },
  instagramHandle: "@essencechicago",
};
```

---

## Responsive Breakpoints

```
Desktop:  1320px container, 4-column grids
Tablet:   1024px — 2-column grids, stack hero images
Mobile:   768px — Single column, mobile menu, stack everything
Small:    480px — Tighter padding, smaller titles
```

Mobile-specific rules:
- Hero title drops to ~2.2rem
- Section padding reduces to 3rem vertical
- Cards go single-column
- Concern grid becomes 1-column (or horizontal scroll)
- Trust bar items stack vertically
- Footer goes single-column
- Navigation becomes hamburger menu

---

## Critical Implementation Notes

1. **Font loading**: Self-host Cormorant Garamond and Outfit for performance. Use `font-display: swap`.
2. **Images**: Use Astro's `<Image>` component for automatic WebP conversion and lazy loading.
3. **Schema markup**: Every page needs LocalBusiness. Service pages add Service + FAQ schema. Blog posts add Article schema.
4. **Internal linking**: Every service page links to 3 related services. Every blog post links to 2-4 service pages. Every concern links to its mapped services.
5. **CTA placement**: Minimum 3 CTAs per service page (hero, mid-page, final). Every page has at least 1 booking CTA.
6. **Vagaro links**: All booking buttons use `target="_blank" rel="noopener noreferrer"` and link to the bookingUrl.
7. **Reduced motion**: Always include `@media (prefers-reduced-motion: reduce)` to disable animations.
