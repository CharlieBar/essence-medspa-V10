# Typography Pairings

Distinctive font combinations that elevate design beyond generic AI aesthetics.

## Pairing Principles

1. **Contrast is key**: Pair fonts with different personalities
2. **Limit to 2-3 fonts**: Display + Body + Optional Accent
3. **Weight variation**: Use a family with multiple weights
4. **Test at scale**: Headlines need to work at 60px+

## Font Categories

### Display/Headlines
Characterful, bold, meant to be seen large

### Body
Readable, refined, works at 14-18px

### Accent
Optional, for UI elements or callouts

---

## Luxury / Refined

### Pairing 1: Editorial Elegance
```css
/* Display */ font-family: 'Playfair Display', serif;
/* Body */ font-family: 'Source Sans Pro', sans-serif;
```
Best for: Fashion, hospitality, high-end services

### Pairing 2: Modern Luxury
```css
/* Display */ font-family: 'Cormorant Garamond', serif;
/* Body */ font-family: 'Montserrat', sans-serif;
```
Best for: Beauty, wellness, premium brands

### Pairing 3: Timeless Sophistication
```css
/* Display */ font-family: 'Libre Baskerville', serif;
/* Body */ font-family: 'Karla', sans-serif;
```
Best for: Legal, finance, consulting

---

## Bold / Modern

### Pairing 4: Tech Forward
```css
/* Display */ font-family: 'Clash Display', sans-serif; /* or Satoshi */
/* Body */ font-family: 'General Sans', sans-serif;
```
Best for: SaaS, startups, tech companies

### Pairing 5: Geometric Power
```css
/* Display */ font-family: 'Bebas Neue', sans-serif;
/* Body */ font-family: 'Open Sans', sans-serif;
```
Best for: Sports, fitness, bold statements

### Pairing 6: Contemporary Edge
```css
/* Display */ font-family: 'Syne', sans-serif;
/* Body */ font-family: 'Inter', sans-serif;
```
Best for: Creative agencies, portfolios

---

## Warm / Approachable

### Pairing 7: Friendly Professional
```css
/* Display */ font-family: 'Cabinet Grotesk', sans-serif;
/* Body */ font-family: 'DM Sans', sans-serif;
```
Best for: Healthcare, education, community

### Pairing 8: Humanist Warmth
```css
/* Display */ font-family: 'Fraunces', serif;
/* Body */ font-family: 'Nunito Sans', sans-serif;
```
Best for: Food, family services, nonprofits

### Pairing 9: Soft Modern
```css
/* Display */ font-family: 'Plus Jakarta Sans', sans-serif;
/* Body */ font-family: 'Outfit', sans-serif;
```
Best for: Apps, consumer products, lifestyle

---

## Creative / Expressive

### Pairing 10: Editorial Bold
```css
/* Display */ font-family: 'Libre Franklin', sans-serif; /* Black weight */
/* Body */ font-family: 'Lora', serif;
```
Best for: Media, publishing, blogs

### Pairing 11: Retro Modern
```css
/* Display */ font-family: 'Archivo Black', sans-serif;
/* Body */ font-family: 'Work Sans', sans-serif;
```
Best for: Entertainment, events, music

### Pairing 12: Art Deco Inspired
```css
/* Display */ font-family: 'Poiret One', cursive;
/* Body */ font-family: 'Josefin Sans', sans-serif;
```
Best for: Luxury events, boutique hotels

---

## Minimal / Clean

### Pairing 13: Swiss Precision
```css
/* Display */ font-family: 'Helvetica Neue', sans-serif;
/* Body */ font-family: 'Helvetica Neue', sans-serif; /* Light weight */
```
Best for: Architecture, design studios

### Pairing 14: Japanese Minimal
```css
/* Display */ font-family: 'Zen Kaku Gothic New', sans-serif;
/* Body */ font-family: 'Noto Sans', sans-serif;
```
Best for: Minimalist brands, wellness

### Pairing 15: Nordic Clean
```css
/* Display */ font-family: 'Darker Grotesque', sans-serif;
/* Body */ font-family: 'IBM Plex Sans', sans-serif;
```
Best for: Fintech, productivity apps

---

## Healthcare Specific

### Pairing 16: Trust & Care
```css
/* Display */ font-family: 'Manrope', sans-serif;
/* Body */ font-family: 'Source Sans Pro', sans-serif;
```
Best for: Medical practices, home care

### Pairing 17: Clinical Warmth
```css
/* Display */ font-family: 'Lexend', sans-serif;
/* Body */ font-family: 'Lato', sans-serif;
```
Best for: Health tech, patient portals

### Pairing 18: Medical Spa Elegance
```css
/* Display */ font-family: 'Tenor Sans', sans-serif;
/* Body */ font-family: 'Quicksand', sans-serif;
```
Best for: Medspas, aesthetic clinics

---

## Premium Font Sources

### Free (Google Fonts)
- fonts.google.com
- All pairings above available free

### Premium (Consider for high-budget projects)
- **Fontshare** (free commercial) - Satoshi, Clash Display, Cabinet Grotesk
- **Adobe Fonts** (subscription) - Acumin, Proxima Nova
- **Type Network** - Occupant Grotesque, Zangezi
- **Klim Type** - Söhne, Untitled Sans
- **Grilli Type** - GT America, GT Walsheim

---

## Type Scale Recommendation

```css
:root {
  /* Mobile-first scale */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: 3rem;       /* 48px */
  --text-6xl: 3.75rem;    /* 60px */
  --text-7xl: 4.5rem;     /* 72px */
  --text-8xl: 6rem;       /* 96px */
  --text-9xl: 8rem;       /* 128px */
}

/* Fluid typography with clamp */
h1 {
  font-size: clamp(2.5rem, 5vw + 1rem, 5rem);
}

h2 {
  font-size: clamp(1.875rem, 3vw + 1rem, 3rem);
}
```

## Loading Fonts Properly

```html
<!-- Preconnect for performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Load only needed weights -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Source+Sans+Pro:wght@400;600&display=swap" rel="stylesheet">
```

```css
/* Font-display for better UX */
@font-face {
  font-family: 'Custom Font';
  src: url('/fonts/custom.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap; /* Show fallback immediately, swap when loaded */
}
```

## Fonts to Avoid (Overused/Generic)

- Inter (unless intentionally minimal)
- Roboto (Android default)
- Arial/Helvetica (system default)
- Poppins (overused)
- Open Sans (too safe)
- Montserrat (everywhere)
- Raleway (dated)

These aren't bad fonts — they're just used so often they no longer create distinction.
