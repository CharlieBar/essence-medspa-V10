# Creative Arsenal

Comprehensive library of design patterns for award-winning landing pages and home pages. Use alongside `design-directions.md` for style-specific implementations.

---

## Hero Section Patterns

### 1. Cinematic Full-Bleed
```
- Full viewport video or image background
- Dark overlay gradient (bottom-heavy for text contrast)
- Single powerful headline (72-160px)
- Minimal supporting text (max 2 lines)
- Subtle scroll indicator animation
- Ken Burns effect on images (slow 15-20s zoom)
- Film grain overlay for texture (Cinematic Noir, Velvet Underground)
- Letterbox bars for theatrical feel
```
**Best for:** Cinematic Noir, Velvet Underground, Obsidian Ember

### 2. Split-Screen Drama
```
- 50/50 or 60/40 vertical split
- One side: bold typography stack
- Other side: striking visual (image, video, 3D object)
- Elements that cross the divide (breaking the boundary)
- Asymmetric on mobile (stack with overlap)
- Offset positioning for tension
```
**Best for:** Editorial, Swiss Precision, Carbon Luxury

### 3. Text-Reveal Hero
```
- Oversized typography (fills viewport width)
- Letter-by-letter or word-by-word reveal on scroll
- Background reveals through text (clip-path mask)
- Scroll-triggered color/texture fill
- Works best with bold sans-serif fonts
- Can reveal video/image through letterforms
```
**Best for:** Bold Maximalist, Neon Brutalist, Yellow Thunder

### 4. Parallax Depth
```
- 3+ layered elements at different scroll speeds
- Foreground (fastest), midground, background (slowest)
- Creates dimensional depth without 3D
- Use transform3d for GPU acceleration
- Performance: limit to 3-4 layers max
- Combine with subtle blur on background layers
```
**Best for:** Midnight Aurora, Dark Botanic, Stellar Dark

### 5. Sticky Transformation
```
- Hero stays pinned during scroll
- Elements transform based on scroll progress
- Text swaps, images morph, colors shift
- Progress indicator optional
- Great for multi-feature reveals
- Requires GSAP ScrollTrigger for smooth control
```
**Best for:** Scrollytelling Epic, Sticky Showcase, Data Scroll

### 6. Minimal Statement
```
- Single headline, maximum impact
- Generous whitespace (50-70% of viewport)
- Typography IS the design element
- Subtle animation on load (opacity fade, slight y-movement)
- Best for confident, established brands
- No supporting text, or single-line tagline only
```
**Best for:** Onyx Minimal, Tokyo Minimal, Swiss Precision

### 7. Bento Hero
```
- Grid of mixed-size stat/content cards
- Asymmetric card sizes (span-2 featured cards)
- Animated counter stats
- Subtle hover effects on each cell
- Works well with badges and icons
- Dense information, high visual energy
```
**Best for:** Bold Maximalist, Gradient Dreams, Neon Mint

### 8. Interactive Canvas
```
- WebGL/Canvas particle systems
- Mouse-following effects (parallax to cursor)
- Generative patterns (noise, flow fields)
- Custom cursor integration
- Three.js for 3D environments
- Performance critical: requestAnimationFrame optimization
```
**Best for:** Liquid Chrome, Electric Violet, Stellar Dark

### 9. Scroll-Jacked Horizontal
```
- Horizontal scroll on vertical wheel/touch input
- Panels reveal sequentially
- Progress indicator recommended (dots or bar)
- Snap points for clean navigation
- Exit strategy at section end
- Touch-friendly with swipe support
```
**Best for:** Horizontal Explorer, Chapter Book, Portfolio sites

### 10. Video Loop Hero
```
- Short looping video (5-15 seconds)
- No audio, autoplay, muted
- Poster image for loading state
- Reduced motion fallback to static image
- Overlay gradient for text contrast
- Consider mobile data: lower res or image fallback
```
**Best for:** Cinematic Noir, Tropical Heat, Velvet Underground

---

## Layout Systems

### Bento Grid
```css
.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax(200px, auto);
  gap: 1rem;
}
.bento-large { grid-column: span 2; grid-row: span 2; }
.bento-wide { grid-column: span 2; }
.bento-tall { grid-row: span 2; }

/* Responsive collapse */
@media (max-width: 768px) {
  .bento { grid-template-columns: repeat(2, 1fr); }
  .bento-large { grid-column: span 2; }
}
```

### Broken Grid
```
- Elements intentionally misaligned (offset by 10-30%)
- Overlapping sections (-5% to -15% overlap)
- Negative margins to break boundaries
- Creates tension and visual interest
- z-index layering critical
- Use sparingly for impact
```

### Asymmetric Split
```css
/* 60/40 Split */
.split-section {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 4rem;
  align-items: center;
}

/* Alternating splits */
.split-section:nth-child(even) {
  grid-template-columns: 1fr 1.5fr;
}
```

### Magazine Editorial
```
- Mixed column widths (1:1.618 ratio common)
- Pull quotes breaking grid bounds
- Images at unexpected sizes (oversized bleeds)
- Drop caps on paragraphs
- Generous margins (15%+ on sides)
- Caption typography as design element
```

### Card Cascade
```css
.card-cascade {
  display: flex;
  gap: -20px; /* Overlap */
}
.card-cascade > * {
  transform: rotate(calc(var(--i) * 2deg));
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}
.card-cascade > *:hover {
  transform: rotate(0) translateY(-10px);
  z-index: 10;
}
```

### Masonry
```css
.masonry {
  columns: 3;
  column-gap: 1.5rem;
}
.masonry > * {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}
```

### Full-Bleed Alternating
```
- Section 1: Contained (max-width with padding)
- Section 2: Full-bleed (edge-to-edge, no padding)
- Alternating creates rhythm
- Background color/image changes reinforce sections
- Great for long-scroll storytelling
```

---

## Scroll Experiences

### Scrollytelling Epic Sequence
```javascript
// Using GSAP ScrollTrigger for chapter-based story
const chapters = gsap.utils.toArray('.chapter');

chapters.forEach((chapter, i) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: chapter,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      markers: false // remove in production
    }
  });
  
  tl.from(chapter.querySelector('.content'), {
    opacity: 0,
    y: 100,
    duration: 1
  })
  .from(chapter.querySelector('.visual'), {
    scale: 0.8,
    opacity: 0
  }, "-=0.5");
});
```

### Sticky Pin with Content Swap
```javascript
// Product features that swap while image stays pinned
gsap.timeline({
  scrollTrigger: {
    trigger: ".sticky-section",
    start: "top top",
    end: "+=300%", // Scroll distance
    pin: true,
    scrub: 1
  }
})
.to(".feature-1", { opacity: 1, y: 0 })
.to(".feature-1", { opacity: 0 }, "+=0.5")
.to(".feature-2", { opacity: 1, y: 0 })
.to(".feature-2", { opacity: 0 }, "+=0.5")
.to(".feature-3", { opacity: 1, y: 0 });
```

### Horizontal Scroll Section
```javascript
// Horizontal panels within vertical page
const track = document.querySelector('.horizontal-track');
const panels = gsap.utils.toArray('.panel');

gsap.to(panels, {
  xPercent: -100 * (panels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal-container",
    pin: true,
    scrub: 1,
    snap: 1 / (panels.length - 1),
    end: () => "+=" + track.offsetWidth
  }
});
```

### Parallax Layers
```javascript
// Multi-layer parallax with different speeds
gsap.to(".layer-bg", {
  y: "30%",
  scrollTrigger: {
    trigger: ".parallax-section",
    scrub: true
  }
});

gsap.to(".layer-mid", {
  y: "15%",
  scrollTrigger: {
    trigger: ".parallax-section",
    scrub: true
  }
});

// Foreground moves opposite or stays fixed
```

### Section Color Morph
```javascript
// Background color transitions between sections
const sections = gsap.utils.toArray('.color-section');

sections.forEach((section) => {
  const bgColor = section.dataset.bg;
  
  ScrollTrigger.create({
    trigger: section,
    start: "top center",
    end: "bottom center",
    onEnter: () => gsap.to("body", { backgroundColor: bgColor }),
    onEnterBack: () => gsap.to("body", { backgroundColor: bgColor })
  });
});
```

### Zoom Journey
```javascript
// Progressive zoom into product/detail
gsap.to(".zoom-target", {
  scale: 3,
  transformOrigin: "center center",
  scrollTrigger: {
    trigger: ".zoom-section",
    start: "top top",
    end: "+=200%",
    pin: true,
    scrub: 1
  }
});
```

---

## Animation Patterns

### Page Load Orchestration
```css
/* Staggered reveal - CSS only */
.reveal { 
  opacity: 0; 
  transform: translateY(30px);
  animation: revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.reveal:nth-child(1) { animation-delay: 0.1s; }
.reveal:nth-child(2) { animation-delay: 0.2s; }
.reveal:nth-child(3) { animation-delay: 0.3s; }
.reveal:nth-child(4) { animation-delay: 0.4s; }

@keyframes revealUp {
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
```

### Smooth Scroll with Lenis
```javascript
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false // Better for mobile
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Connect to GSAP ScrollTrigger
gsap.ticker.add((time) => lenis.raf(time * 1000));
```

### Counter Animation
```javascript
// Animated number counters on scroll
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const target = parseInt(counter.dataset.target);
  
  ScrollTrigger.create({
    trigger: counter,
    onEnter: () => {
      gsap.to(counter, {
        textContent: target,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        modifiers: {
          textContent: value => Math.round(value).toLocaleString()
        }
      });
    },
    once: true
  });
});
```

### Text Reveal (Letter by Letter)
```javascript
// Split text and reveal
const text = new SplitType('.reveal-text', { types: 'chars' });

gsap.from(text.chars, {
  opacity: 0,
  y: 20,
  rotateX: -90,
  stagger: 0.02,
  duration: 0.5,
  ease: "back.out(1.7)",
  scrollTrigger: {
    trigger: '.reveal-text',
    start: "top 80%"
  }
});
```

### Hover Micro-interactions
```css
/* Card lift with shadow depth */
.card {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), 
              box-shadow 0.3s ease;
}
.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

/* Image zoom in container */
.image-container {
  overflow: hidden;
}
.image-container img {
  transition: transform 0.6s ease;
}
.image-container:hover img {
  transform: scale(1.1);
}

/* Button glow pulse */
.btn-glow {
  position: relative;
}
.btn-glow::after {
  content: '';
  position: absolute;
  inset: -2px;
  background: inherit;
  filter: blur(15px);
  opacity: 0;
  z-index: -1;
  transition: opacity 0.3s;
}
.btn-glow:hover::after {
  opacity: 0.6;
}
```

### Magnetic Button Effect
```javascript
// Magnetic cursor attraction
const buttons = document.querySelectorAll('.magnetic');

buttons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.3 });
  });
});
```

### Film Grain Overlay
```css
/* For Cinematic Noir, Velvet Underground */
.film-grain::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 9999;
  animation: grainShift 0.5s steps(10) infinite;
}

@keyframes grainShift {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-2%, -2%); }
  30% { transform: translate(1%, -1%); }
  50% { transform: translate(-1%, 2%); }
  70% { transform: translate(2%, 1%); }
  90% { transform: translate(-2%, 0); }
}
```

---

## Background Treatments

### Gradient Mesh
```css
.gradient-mesh {
  background: 
    radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%),
    radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%),
    radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%),
    radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%),
    hsla(220,30%,5%,1);
}
```

### Animated Gradient
```css
.animated-gradient {
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

### Glassmorphism
```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

/* Dark glass variant */
.glass-dark {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Noise Texture Overlay
```css
.noise-overlay::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
  pointer-events: none;
  mix-blend-mode: overlay;
}
```

### Floating Blobs
```css
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
  animation: float 20s ease-in-out infinite;
}
.blob-1 {
  width: 400px;
  height: 400px;
  background: #ff6b9d;
  top: 10%;
  left: 10%;
}
.blob-2 {
  width: 350px;
  height: 350px;
  background: #00d4ff;
  top: 50%;
  right: 10%;
  animation-delay: -7s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
```

---

## Section Patterns

### Feature Showcase (Alternating)
```
Layout:
- Large visual (60-65% width)
- Offset text block (35-40% width)
- Vertical centering with intentional offset
- Alternating left/right on each section
- Subtle parallax on images (5-10% movement)
```

### Social Proof Bar
```
Elements:
- Logo cloud: grayscale → color on hover
- 5-7 logos max, evenly spaced or marquee
- Testimonial carousel with oversized quote marks
- Metric counters with scroll-triggered animation
- Trust badges with subtle glow on dark themes
```

### Process/Steps
```
Variants:
1. Numbered with oversized typography (01, 02, 03)
2. Connected with animated SVG line
3. Cards that stack or fan on scroll
4. Vertical timeline with scroll progress indicator
5. Horizontal stepper with active state styling
```

### CTA Section
```
Best Practices:
- Background contrast shift from previous section
- Floating decorative elements for depth
- Single focused headline + single button
- Button with magnetic/glow effect
- Urgency through design, not copy ("Limited" etc.)
- Consider full-bleed background image/video
```

### Footer as Experience
```
Make it a design moment:
- Background treatment continuation (not flat gray)
- Logo at scale (larger than expected)
- Link organization with clear hierarchy
- Newsletter input with custom styling
- Easter egg interactions (hover surprises)
- Maintain brand voice in microcopy
```

---

## Mobile Adaptations

### Touch-First Principles
- Larger tap targets (minimum 44px × 44px)
- Swipe gestures where natural (carousels, cards)
- Reduced motion for performance (prefers-reduced-motion)
- Stack intelligently (not just collapse everything)
- Thumb-zone consideration for key CTAs

### Mobile Hero Adjustments
- Portrait crop considerations (16:9 → 4:3 or taller)
- Shorter headlines (2-3 words per line max)
- Thumb-reachable CTAs (bottom half of screen)
- Video → static image fallback (data/performance)
- Consider split hero stacking: visual first, then text

### Navigation Patterns
- Full-screen overlay menu with animation
- Bottom sheet navigation for mobile apps
- Gesture-based drawer (swipe from edge)
- Sticky header with scroll-hide (saves space)
- Hamburger with creative animation (not just ≡)

### Performance Optimization
- Lazy load images below fold
- Reduce animation complexity on mobile
- Use CSS transforms over position changes
- Intersection Observer for scroll triggers
- Test on real devices, not just DevTools
