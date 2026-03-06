# Hero Patterns

Detailed implementation guides for hero section variations.

## 1. Cinematic Full-Bleed Video

```html
<section class="hero">
  <video class="hero-video" autoplay muted loop playsinline>
    <source src="hero.mp4" type="video/mp4">
  </video>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <h1 class="hero-title">Your Powerful Statement</h1>
    <p class="hero-subtitle">Supporting context that builds desire</p>
    <a href="#" class="hero-cta">Take Action</a>
  </div>
  <div class="scroll-indicator">
    <span>Scroll</span>
    <div class="scroll-line"></div>
  </div>
</section>
```

```css
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.3) 0%,
    rgba(0,0,0,0.5) 50%,
    rgba(0,0,0,0.8) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 10%;
  color: white;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 7rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeUp 1s ease 0.3s forwards;
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: white;
  opacity: 0.7;
}

.scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, white, transparent);
  animation: scrollPulse 2s ease infinite;
}

@keyframes scrollPulse {
  0%, 100% { transform: scaleY(1); opacity: 1; }
  50% { transform: scaleY(0.5); opacity: 0.5; }
}
```

## 2. Split-Screen with Media

```html
<section class="hero-split">
  <div class="hero-split-content">
    <span class="hero-eyebrow">Category / Tagline</span>
    <h1 class="hero-split-title">Headlines That<br>Demand Attention</h1>
    <p class="hero-split-desc">A supporting paragraph that expands on the promise without overwhelming.</p>
    <div class="hero-split-ctas">
      <a href="#" class="btn-primary">Primary Action</a>
      <a href="#" class="btn-secondary">Learn More</a>
    </div>
  </div>
  <div class="hero-split-media">
    <img src="hero-image.jpg" alt="" class="hero-split-image">
    <div class="hero-split-accent"></div>
  </div>
</section>
```

```css
.hero-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

.hero-split-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem 6%;
  padding-right: 4rem;
}

.hero-split-media {
  position: relative;
  overflow: hidden;
}

.hero-split-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Accent shape crossing the divide */
.hero-split-accent {
  position: absolute;
  left: -50px;
  top: 50%;
  transform: translateY(-50%);
  width: 100px;
  height: 300px;
  background: var(--accent-color);
  border-radius: 50px;
}

@media (max-width: 768px) {
  .hero-split {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }
  .hero-split-content { order: 2; }
  .hero-split-media { order: 1; }
}
```

## 3. Text Reveal with Clip Path

```html
<section class="hero-reveal">
  <div class="hero-reveal-bg">
    <img src="background.jpg" alt="">
  </div>
  <h1 class="hero-reveal-text">
    <span class="word">BREAK</span>
    <span class="word">THE</span>
    <span class="word">RULES</span>
  </h1>
</section>
```

```css
.hero-reveal {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  overflow: hidden;
}

.hero-reveal-bg {
  position: absolute;
  inset: 0;
  clip-path: inset(0);
}

.hero-reveal-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-reveal-text {
  position: relative;
  z-index: 10;
  font-size: clamp(4rem, 15vw, 12rem);
  font-weight: 900;
  text-align: center;
  color: transparent;
  -webkit-text-stroke: 2px white;
  display: flex;
  flex-direction: column;
  line-height: 0.9;
}

.hero-reveal-text .word {
  display: block;
  overflow: hidden;
}

.hero-reveal-text .word::after {
  content: attr(data-text);
  position: absolute;
  left: 0;
  color: white;
  -webkit-text-stroke: 0;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.8s cubic-bezier(0.77, 0, 0.175, 1);
}

.hero-reveal:hover .word::after {
  clip-path: inset(0 0 0 0);
}
```

## 4. Parallax Depth Layers

```html
<section class="hero-parallax">
  <div class="parallax-layer parallax-bg" data-speed="0.2">
    <img src="bg-layer.jpg" alt="">
  </div>
  <div class="parallax-layer parallax-mid" data-speed="0.5">
    <img src="mid-layer.png" alt="">
  </div>
  <div class="parallax-layer parallax-content" data-speed="0.8">
    <h1>Depth Creates Drama</h1>
  </div>
  <div class="parallax-layer parallax-fg" data-speed="1">
    <img src="fg-element.png" alt="">
  </div>
</section>
```

```javascript
// Simple parallax effect
document.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('.parallax-layer').forEach(layer => {
    const speed = layer.dataset.speed;
    layer.style.transform = `translateY(${scrollY * speed}px)`;
  });
});
```

## 5. Sticky Scroll Transformation

```html
<section class="hero-sticky">
  <div class="sticky-container">
    <div class="sticky-content">
      <h1 class="sticky-title">
        <span class="title-line" data-text="We Create">We Create</span>
        <span class="title-line dynamic" data-words='["Experiences", "Emotions", "Memories", "Impact"]'>Experiences</span>
      </h1>
    </div>
    <div class="sticky-progress"></div>
  </div>
  <div class="scroll-spacer"></div>
</section>
```

```css
.hero-sticky {
  height: 300vh; /* Scroll distance */
}

.sticky-container {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scroll-spacer {
  height: 200vh;
}
```

```javascript
// Word swap on scroll
const dynamicText = document.querySelector('.dynamic');
const words = JSON.parse(dynamicText.dataset.words);
const section = document.querySelector('.hero-sticky');

window.addEventListener('scroll', () => {
  const rect = section.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
  const wordIndex = Math.floor(progress * words.length);
  dynamicText.textContent = words[Math.min(wordIndex, words.length - 1)];
});
```

## 6. Minimal Statement Hero

```html
<section class="hero-minimal">
  <h1 class="minimal-title">
    Less, but better.
  </h1>
</section>
```

```css
.hero-minimal {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #fafafa;
}

.minimal-title {
  font-family: 'Editorial New', serif;
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 300;
  letter-spacing: -0.02em;
  color: #111;
  opacity: 0;
  animation: minimalReveal 1.5s ease 0.5s forwards;
}

@keyframes minimalReveal {
  from {
    opacity: 0;
    letter-spacing: 0.1em;
  }
  to {
    opacity: 1;
    letter-spacing: -0.02em;
  }
}
```

## 7. 3D WebGL Hero (Three.js)

```javascript
// Basic Three.js hero with floating shapes
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.querySelector('.hero-canvas').appendChild(renderer.domElement);

// Create floating geometry
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshStandardMaterial({ 
  color: 0x6366f1,
  metalness: 0.7,
  roughness: 0.2
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Lighting
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

camera.position.z = 5;

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  torusKnot.rotation.x += 0.005;
  torusKnot.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();
```

## 8. Interactive Particle Hero

```javascript
// Canvas particle system that follows cursor
const canvas = document.querySelector('.particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
  }
  
  update() {
    // Move toward mouse
    if (mouse.x && mouse.y) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 200) {
        this.x += dx * 0.02;
        this.y += dy * 0.02;
      }
    }
    this.x += this.speedX;
    this.y += this.speedY;
  }
  
  draw() {
    ctx.fillStyle = 'rgba(99, 102, 241, 0.6)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Initialize particles
for (let i = 0; i < 100; i++) {
  particles.push(new Particle());
}

canvas.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}
animate();
```

## Performance Guidelines

1. **Video**: Use compressed MP4, consider poster image for slow connections
2. **Parallax**: Use `transform` over `top/left`, limit layers
3. **Particles**: Cap particle count, use requestAnimationFrame
4. **3D**: Lower polygon count for mobile, add LOD
5. **Animations**: Use `will-change` sparingly, prefer `transform/opacity`
6. **Mobile**: Reduce or disable heavy effects, test on real devices
