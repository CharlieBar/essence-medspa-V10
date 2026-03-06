# Tailwind CSS Configuration — Essence Medspa

## Complete tailwind.config.mjs

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          900: '#0a2118',
          800: '#0d2e22',
          700: '#11402f',
          600: '#16573f',
          500: '#1a6b4d',
          400: '#2d8a66',
          300: '#4aad85',
        },
        gold: {
          500: '#b8963e',
          400: '#c9a84e',
          300: '#d4b96a',
          200: '#e0cb8e',
          100: '#f0e4c3',
        },
        cream: {
          DEFAULT: '#faf6ef',
          dark: '#f0e9dc',
        },
        'warm-white': '#fdfcf9',
        'warm-gray': {
          100: '#f5f2ed',
          200: '#e8e3da',
          300: '#d1c9bc',
          500: '#8a8178',
          700: '#5a524a',
          900: '#2d2822',
        },
      },

      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Outfit', '"Helvetica Neue"', 'sans-serif'],
      },

      fontSize: {
        'hero': ['clamp(2.8rem, 6vw, 5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'section': ['clamp(2rem, 4vw, 3.2rem)', { lineHeight: '1.15' }],
        'service-hero': ['clamp(2.4rem, 5vw, 3.8rem)', { lineHeight: '1.1' }],
        'eyebrow': ['0.72rem', { letterSpacing: '0.25em', fontWeight: '500' }],
        'card-title': ['1.3rem', { lineHeight: '1.25', fontWeight: '500' }],
      },

      borderRadius: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'full': '9999px',
      },

      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'dramatic': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      boxShadow: {
        'card': '0 20px 50px rgba(0, 0, 0, 0.08)',
        'card-dark': '0 25px 50px rgba(0, 0, 0, 0.3)',
        'gold': '0 12px 35px rgba(184, 150, 62, 0.35)',
        'gold-sm': '0 8px 25px rgba(184, 150, 62, 0.3)',
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },

      maxWidth: {
        'narrow': '800px',
        'content': '1320px',
      },

      animation: {
        'orb-float': 'orbFloat 12s ease-in-out infinite alternate',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'line-reveal': 'lineReveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scroll-pulse': 'scrollPulse 2s ease-in-out infinite',
        'preloader': 'preloaderReveal 1.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards',
      },

      keyframes: {
        orbFloat: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '100%': { transform: 'translate(10px, -10px) scale(1.05)' },
        },
        fadeUp: {
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        lineReveal: {
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.6' },
          '50%': { transform: 'scaleY(0.5)', opacity: '0.2' },
        },
        preloaderReveal: {
          '0%': { opacity: '0', letterSpacing: '0.3em' },
          '50%': { opacity: '1' },
          '100%': { opacity: '1', letterSpacing: '0.15em' },
        },
      },
    },
  },
  plugins: [],
};
```

## Global CSS (src/styles/global.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ========================================
   FONT IMPORTS (self-hosted preferred)
   ======================================== */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap');

/* ========================================
   BASE STYLES
   ======================================== */
@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
  }

  body {
    font-family: theme('fontFamily.body');
    font-weight: 400;
    color: theme('colors.warm-gray.900');
    background: theme('colors.warm-white');
    line-height: 1.6;
  }

  /* Selection color */
  ::selection {
    background: rgba(184, 150, 62, 0.2);
    color: theme('colors.warm-gray.900');
  }
}

/* ========================================
   COMPONENT UTILITIES
   ======================================== */
@layer components {
  /* Scroll reveal animation class */
  .anim {
    opacity: 0;
    transform: translateY(35px);
    transition: opacity 0.7s theme('transitionTimingFunction.smooth'),
                transform 0.7s theme('transitionTimingFunction.smooth');
  }
  .anim.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .anim.d1 { transition-delay: 0.1s; }
  .anim.d2 { transition-delay: 0.2s; }
  .anim.d3 { transition-delay: 0.3s; }
  .anim.d4 { transition-delay: 0.4s; }

  /* Gold gradient border on hover */
  .gold-top-border::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, theme('colors.gold.500'), theme('colors.emerald.400'));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s theme('transitionTimingFunction.smooth');
  }
  .gold-top-border:hover::before {
    transform: scaleX(1);
  }

  /* Dark section gradient overlays */
  .dark-section-glow {
    background:
      radial-gradient(ellipse at 30% 50%, rgba(26, 107, 77, 0.2) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 50%, rgba(184, 150, 62, 0.06) 0%, transparent 40%);
  }
}

/* ========================================
   REDUCED MOTION
   ======================================== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Astro Config (astro.config.mjs)

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://essence-medspa.com',
  integrations: [
    tailwind(),
    sitemap(),
    preact(), // For interactive islands (carousel, filter, testimonials)
  ],
  image: {
    domains: ['images.unsplash.com'], // Allow during development
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
```
