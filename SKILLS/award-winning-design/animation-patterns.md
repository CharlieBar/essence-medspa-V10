# Animation Patterns

Implementation guide for scroll animations, micro-interactions, and page transitions.

## Animation Libraries

### GSAP (GreenSock)
Best for: Complex timelines, scroll-triggered animations, high performance
```bash
npm install gsap
```

### Framer Motion (React)
Best for: React projects, gesture-based interactions, layout animations
```bash
npm install framer-motion
```

### Lenis
Best for: Smooth scrolling foundation
```bash
npm install @studio-freight/lenis
```

### Motion One
Best for: Lightweight alternative to GSAP
```bash
npm install motion
```

## Smooth Scroll Setup (Lenis)

```javascript
import Lenis from '@studio-freight/lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
  smoothTouch: false, // Disable on touch for native feel
});

// Integration with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

## Page Load Animations

### Staggered Reveal (GSAP)
```javascript
gsap.from('.reveal-item', {
  y: 60,
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
  ease: 'power3.out',
  delay: 0.3
});
```

### Staggered Reveal (CSS Only)
```css
.reveal-item {
  opacity: 0;
  transform: translateY(40px);
  animation: revealUp 0.8s ease forwards;
}

.reveal-item:nth-child(1) { animation-delay: 0.1s; }
.reveal-item:nth-child(2) { animation-delay: 0.2s; }
.reveal-item:nth-child(3) { animation-delay: 0.3s; }
.reveal-item:nth-child(4) { animation-delay: 0.4s; }
.reveal-item:nth-child(5) { animation-delay: 0.5s; }

@keyframes revealUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Staggered Reveal (Framer Motion)
```jsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { y: 40, opacity: 0 },
  show: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

function RevealList({ items }) {
  return (
    <motion.ul variants={container} initial="hidden" animate="show">
      {items.map((item, i) => (
        <motion.li key={i} variants={item}>{item}</motion.li>
      ))}
    </motion.ul>
  );
}
```

## Scroll-Triggered Animations

### Basic ScrollTrigger (GSAP)
```javascript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Fade in on scroll
gsap.from('.section', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',
    end: 'top 20%',
    toggleActions: 'play none none reverse'
  },
  y: 80,
  opacity: 0,
  duration: 1
});

// Scrub animation (tied to scroll position)
gsap.to('.parallax-element', {
  scrollTrigger: {
    trigger: '.parallax-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  },
  y: -200
});
```

### Pin and Transform
```javascript
gsap.to('.horizontal-track', {
  xPercent: -100 * (panels.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.horizontal-container',
    pin: true,
    scrub: 1,
    snap: 1 / (panels.length - 1),
    end: () => '+=' + document.querySelector('.horizontal-track').offsetWidth
  }
});
```

### Intersection Observer (Vanilla JS)
```javascript
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Optional: unobserve after animation
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
```

### Scroll-Triggered (Framer Motion)
```jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function ScrollReveal({ children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  return (
    <motion.div
      ref={ref}
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

## Micro-Interactions

### Magnetic Button
```javascript
const buttons = document.querySelectorAll('.magnetic-btn');

buttons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)'
    });
  });
});
```

### Card Hover Lift
```css
.card {
  transition: transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1),
              box-shadow 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.card:hover {
  transform: translateY(-12px);
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### Image Reveal on Hover
```css
.image-reveal {
  position: relative;
  overflow: hidden;
}

.image-reveal img {
  transform: scale(1.1);
  transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.image-reveal::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.image-reveal:hover img {
  transform: scale(1);
}

.image-reveal:hover::after {
  opacity: 1;
}
```

### Text Scramble Effect
```javascript
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#________';
    this.update = this.update.bind(this);
  }
  
  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise(resolve => this.resolve = resolve);
    this.queue = [];
    
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }
    
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }
  
  update() {
    let output = '';
    let complete = 0;
    
    for (let i = 0; i < this.queue.length; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += char;
      } else {
        output += from;
      }
    }
    
    this.el.innerText = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

// Usage
const el = document.querySelector('.scramble-text');
const scrambler = new TextScramble(el);
el.addEventListener('mouseenter', () => scrambler.setText('Hover Text'));
el.addEventListener('mouseleave', () => scrambler.setText('Original'));
```

## Easing Reference

### CSS Cubic Bezier
```css
/* Smooth ease-out */
transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);

/* Punchy entrance */
transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

/* Smooth deceleration */
transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);

/* Quick start, smooth end */
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
```

### GSAP Eases
```javascript
// Common eases
ease: 'power2.out'    // Smooth deceleration
ease: 'power3.out'    // Stronger deceleration
ease: 'power4.inOut'  // Dramatic in-out
ease: 'back.out(1.7)' // Slight overshoot
ease: 'elastic.out(1, 0.5)' // Bouncy
ease: 'expo.out'      // Quick start, long tail
```

## Performance Tips

1. **Use transform and opacity** - Only properties that don't trigger layout
2. **will-change sparingly** - Only on elements about to animate
3. **Debounce scroll handlers** - Especially with IntersectionObserver
4. **GPU acceleration** - `transform: translateZ(0)` or `will-change: transform`
5. **Reduce motion** - Respect user preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  // Initialize animations
}
```
