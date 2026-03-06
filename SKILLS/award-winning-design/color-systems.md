# Color Systems

Strategic color approaches that create emotion and brand distinction.

## Color Strategy Types

### 1. Monochromatic Drama
Single hue with extreme value range. Creates sophistication and cohesion.

```css
/* Deep Blue Mono */
:root {
  --color-50: #eff6ff;
  --color-100: #dbeafe;
  --color-200: #bfdbfe;
  --color-300: #93c5fd;
  --color-400: #60a5fa;
  --color-500: #3b82f6;
  --color-600: #2563eb;
  --color-700: #1d4ed8;
  --color-800: #1e40af;
  --color-900: #1e3a8a;
  --color-950: #172554;
}
```

Best for: Tech, corporate, minimalist brands

### 2. Complementary Tension
Two opposing colors for energy and contrast.

```css
/* Orange + Deep Blue */
:root {
  --primary: #f97316;
  --primary-light: #fdba74;
  --primary-dark: #c2410c;
  --secondary: #1e40af;
  --secondary-light: #3b82f6;
  --secondary-dark: #1e3a8a;
}
```

Best for: Sports, entertainment, bold brands

### 3. Split-Complementary
One base color + two adjacent to its complement. Balanced but dynamic.

```css
/* Teal + Coral + Gold */
:root {
  --primary: #0d9488;    /* Teal */
  --accent-warm: #f97316; /* Orange/Coral */
  --accent-gold: #eab308; /* Gold */
}
```

Best for: Creative agencies, lifestyle brands

### 4. Analogous Harmony
Adjacent colors on the wheel. Cohesive and calming.

```css
/* Sunset Gradient: Red → Orange → Yellow */
:root {
  --color-1: #dc2626;
  --color-2: #ea580c;
  --color-3: #f97316;
  --color-4: #fb923c;
  --color-5: #fbbf24;
}

/* Ocean: Teal → Blue → Purple */
:root {
  --color-1: #0d9488;
  --color-2: #0891b2;
  --color-3: #0284c7;
  --color-4: #4f46e5;
  --color-5: #7c3aed;
}
```

Best for: Gradients, wellness, nature brands

### 5. Accent Pop
Neutral base with one electric accent color.

```css
/* Charcoal + Electric */
:root {
  --neutral-50: #fafafa;
  --neutral-100: #f5f5f5;
  --neutral-200: #e5e5e5;
  --neutral-300: #d4d4d4;
  --neutral-400: #a3a3a3;
  --neutral-500: #737373;
  --neutral-600: #525252;
  --neutral-700: #404040;
  --neutral-800: #262626;
  --neutral-900: #171717;
  
  --accent: #10b981;      /* Emerald */
  --accent-light: #34d399;
  --accent-dark: #059669;
}
```

Best for: SaaS, portfolios, professional services

### 6. Dark Mode Luxury
Deep backgrounds with luminous highlights.

```css
:root {
  --bg-primary: #0a0a0a;
  --bg-secondary: #171717;
  --bg-tertiary: #262626;
  --surface: rgba(255, 255, 255, 0.05);
  --surface-hover: rgba(255, 255, 255, 0.1);
  --border: rgba(255, 255, 255, 0.1);
  
  --text-primary: #fafafa;
  --text-secondary: #a3a3a3;
  --text-muted: #525252;
  
  --accent: #a855f7;       /* Purple glow */
  --accent-glow: rgba(168, 85, 247, 0.4);
}
```

Best for: Tech products, gaming, premium apps

---

## Industry Color Palettes

### Healthcare: Trust & Calm
```css
:root {
  --primary: #0284c7;      /* Medical Blue */
  --primary-light: #38bdf8;
  --secondary: #14b8a6;    /* Teal/Healing */
  --accent: #22c55e;       /* Health Green */
  --warm: #fbbf24;         /* Warmth */
  --neutral: #64748b;
  --bg: #f8fafc;
}
```

### Medical Spa: Elegance & Aspiration
```css
:root {
  --primary: #9333ea;      /* Luxe Purple */
  --primary-light: #c084fc;
  --secondary: #ec4899;    /* Beauty Pink */
  --gold: #d4af37;         /* Premium Gold */
  --cream: #fdf4e3;
  --charcoal: #27272a;
}
```

### Wellness: Serenity & Nature
```css
:root {
  --primary: #059669;      /* Sage Green */
  --primary-light: #6ee7b7;
  --secondary: #0d9488;    /* Teal */
  --earth: #92400e;        /* Earthy Brown */
  --sand: #fef3c7;
  --stone: #78716c;
}
```

### SaaS/Tech: Innovation & Clarity
```css
:root {
  --primary: #6366f1;      /* Indigo */
  --primary-light: #a5b4fc;
  --secondary: #8b5cf6;    /* Violet */
  --accent: #06b6d4;       /* Cyan */
  --success: #10b981;
  --dark: #0f172a;
  --light: #f1f5f9;
}
```

### Finance: Security & Sophistication
```css
:root {
  --primary: #1e3a5f;      /* Navy */
  --primary-light: #3b82f6;
  --secondary: #0f766e;    /* Deep Teal */
  --gold: #b8860b;         /* Status Gold */
  --charcoal: #1f2937;
  --platinum: #e5e7eb;
}
```

### Food/Restaurant: Appetite & Warmth
```css
:root {
  --primary: #dc2626;      /* Appetite Red */
  --secondary: #ea580c;    /* Warm Orange */
  --accent: #15803d;       /* Fresh Green */
  --cream: #fef9e7;
  --espresso: #3c2415;
  --gold: #fbbf24;
}
```

---

## Gradient Strategies

### Linear Gradients
```css
/* Vibrant diagonal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Subtle brand gradient */
background: linear-gradient(180deg, #fafafa 0%, #e5e7eb 100%);

/* Dark mode glow */
background: linear-gradient(180deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%);
```

### Mesh Gradients
```css
/* Multi-point gradient */
background: 
  radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%),
  radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%),
  radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%),
  radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%),
  radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%),
  radial-gradient(at 80% 100%, hsla(242,100%,70%,1) 0px, transparent 50%),
  radial-gradient(at 0% 0%, hsla(343,100%,76%,1) 0px, transparent 50%);
```

### Animated Gradients
```css
.animated-gradient {
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradient 15s ease infinite;
}

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

---

## Color Tokens (Design System Format)

```css
:root {
  /* Brand */
  --color-brand-primary: #6366f1;
  --color-brand-secondary: #8b5cf6;
  --color-brand-accent: #06b6d4;
  
  /* Semantic */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #3b82f6;
  
  /* Surfaces */
  --color-surface-primary: #ffffff;
  --color-surface-secondary: #f9fafb;
  --color-surface-tertiary: #f3f4f6;
  --color-surface-inverse: #111827;
  
  /* Text */
  --color-text-primary: #111827;
  --color-text-secondary: #4b5563;
  --color-text-tertiary: #9ca3af;
  --color-text-inverse: #ffffff;
  --color-text-link: var(--color-brand-primary);
  
  /* Borders */
  --color-border-default: #e5e7eb;
  --color-border-strong: #d1d5db;
  --color-border-focus: var(--color-brand-primary);
  
  /* Overlays */
  --color-overlay-light: rgba(255, 255, 255, 0.8);
  --color-overlay-dark: rgba(0, 0, 0, 0.5);
}
```

---

## Accessibility Guidelines

### Contrast Ratios (WCAG 2.1)
- **Normal text**: 4.5:1 minimum
- **Large text (18px+ bold, 24px+ regular)**: 3:1 minimum
- **UI components**: 3:1 minimum

### Testing Tools
- WebAIM Contrast Checker
- Stark (Figma plugin)
- Chrome DevTools Accessibility panel

### Common Fixes
```css
/* Too light? Darken the text color */
--text-on-light-bg: #1f2937;  /* Not #6b7280 */

/* Too dark background? Use lighter text */
--text-on-dark-bg: #f9fafb;   /* Not #d1d5db */

/* Colored buttons? Test with white/black text */
.btn-primary {
  background: #6366f1;
  color: white; /* Passes at 4.56:1 */
}
```

---

## Colors to Avoid

- **Pure black (#000000)** — Too harsh, use #171717 or similar
- **Pure white on screens** — #fafafa or #f8fafc feels softer
- **Neon without purpose** — Electric colors need strategic use
- **Corporate blue default** — #0066cc is everywhere, differentiate
- **Gray text on gray backgrounds** — Low contrast, hard to read
- **Rainbow palettes** — More than 3-4 colors creates chaos
