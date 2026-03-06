# Component Patterns — Essence Medspa

Every component below is the exact pattern to follow. Classes are Tailwind utilities matching the design system tokens.

## Table of Contents
1. Section Header
2. Buttons
3. Service Card
4. Concern Card
5. Benefit Card
6. Testimonial Card
7. Blog Card
8. Pricing Card
9. FAQ Accordion
10. Process Steps
11. Candidates Section
12. Trust Bar
13. Booking CTA Section
14. Results Stats
15. Related Services
16. Breadcrumbs
17. Star Rating

---

## 1. Section Header

Used at the top of every section. Two variants: light bg and dark bg.

```astro
---
interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  centered?: boolean;
}
const { eyebrow, title, subtitle, dark = false, centered = true } = Astro.props;
---

<div class:list={[centered && 'text-center', 'anim']}>
  <p class:list={[
    'text-eyebrow uppercase mb-3',
    dark ? 'text-gold-300' : 'text-gold-500'
  ]}>
    {eyebrow}
  </p>
  <h2 class:list={[
    'font-display text-section font-normal leading-tight mb-4',
    dark ? 'text-cream' : 'text-warm-gray-900'
  ]}>
    {title}
  </h2>
  {subtitle && (
    <p class:list={[
      'text-base font-light max-w-[560px] leading-relaxed',
      centered && 'mx-auto',
      dark ? 'text-cream/60' : 'text-warm-gray-500'
    ]}>
      {subtitle}
    </p>
  )}
</div>
```

---

## 2. Buttons

### Primary (Gold CTA)
```astro
<a
  href={href}
  class="inline-flex items-center gap-2 px-9 py-4 bg-gold-500 text-emerald-900
         font-medium text-[0.85rem] tracking-[0.12em] uppercase rounded-full
         transition-all duration-400 ease-smooth
         hover:-translate-y-[3px] hover:bg-gold-300 hover:shadow-gold"
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
>
  <span>{text}</span>
  <span class="transition-transform duration-300 ease-smooth group-hover:translate-x-1">→</span>
</a>
```

### Secondary (Outline on dark bg)
```astro
<a
  href={href}
  class="inline-flex items-center gap-2 px-8 py-4 text-cream
         font-normal text-[0.85rem] tracking-[0.08em]
         border border-cream/20 rounded-full
         transition-all duration-300 ease-smooth
         hover:border-gold-400 hover:text-gold-300 hover:bg-gold-500/5"
>
  {text} <span>→</span>
</a>
```

### Dark (on light bg)
```astro
<a
  href={href}
  class="inline-flex items-center gap-2 px-9 py-4 bg-emerald-800 text-cream
         font-medium text-[0.85rem] tracking-[0.1em] uppercase rounded-full
         transition-all duration-400 ease-smooth
         hover:bg-emerald-700 hover:-translate-y-0.5 hover:shadow-lg"
>
  {text} <span>→</span>
</a>
```

---

## 3. Service Card

Used in service grids on homepage and category pages.

```astro
<div class="bg-warm-white border border-warm-gray-200 rounded-3xl overflow-hidden
            transition-all duration-400 ease-smooth
            hover:-translate-y-2 hover:shadow-card hover:border-gold-300
            group">
  <!-- Image area -->
  <div class="h-[200px] relative overflow-hidden"
       style={`background: linear-gradient(135deg, var(--gradient-from), var(--gradient-to));`}>
    {badge && (
      <span class="absolute top-4 left-4 px-3 py-1 bg-gold-500 text-emerald-900
                    text-[0.65rem] font-semibold tracking-[0.12em] uppercase rounded-full z-10">
        {badge}
      </span>
    )}
  </div>

  <!-- Body -->
  <div class="p-6">
    <p class="text-[0.68rem] font-medium tracking-[0.12em] uppercase text-gold-500 mb-2">
      {category}
    </p>
    <h3 class="font-display text-card-title text-warm-gray-900 mb-2">{title}</h3>
    <p class="text-[0.85rem] font-light text-warm-gray-500 leading-relaxed mb-4 line-clamp-3">
      {description}
    </p>

    <!-- Footer -->
    <div class="flex items-center justify-between pt-4 border-t border-warm-gray-200">
      <span class="font-display text-[1.2rem] font-semibold text-emerald-600">{price}</span>
      <span class="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-gold-500
                    inline-flex items-center gap-1.5
                    transition-[gap] duration-300 ease-smooth group-hover:gap-3">
        Learn More <span>→</span>
      </span>
    </div>
  </div>
</div>
```

---

## 4. Concern Card

Used in the "Your Concerns, Our Solutions" grid. Dark background context.

```astro
<a href={`/concerns/${slug}`}
   class="relative rounded-3xl overflow-hidden min-h-[280px] cursor-pointer
          transition-all duration-500 ease-smooth group
          hover:-translate-y-1.5 hover:shadow-card-dark">
  <!-- Background image -->
  <div class="absolute inset-0 bg-cover bg-center
              transition-transform duration-600 ease-smooth
              group-hover:scale-105"
       style={`background-image: url('${image}');`}>
  </div>

  <!-- Overlay -->
  <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10"></div>

  <!-- Content -->
  <div class="absolute bottom-0 left-0 right-0 p-7 z-10">
    <p class="text-[0.72rem] font-normal tracking-[0.08em] text-gold-200 mb-1">{concern}</p>
    <h3 class="font-display text-[1.5rem] font-medium text-cream leading-tight mb-2">{headline}</h3>
    <p class="text-[0.82rem] font-light text-cream/60 leading-relaxed mb-4">{description}</p>
    <span class="inline-flex items-center gap-2 text-[0.75rem] font-medium
                 tracking-[0.12em] uppercase text-gold-400
                 transition-[gap] duration-300 ease-smooth group-hover:gap-3">
      Find Solution <span>→</span>
    </span>
  </div>
</a>
```

---

## 5. Benefit Card

6-column grid on service pages. Light background.

```astro
<div class="relative bg-warm-white border border-warm-gray-200 rounded-3xl p-8
            overflow-hidden gold-top-border
            transition-all duration-400 ease-smooth
            hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]
            hover:border-gold-200">
  <div class="w-[52px] h-[52px] flex items-center justify-center rounded-full
              bg-emerald-600/8 text-emerald-600 text-[1.3rem] mb-5">
    {icon}
  </div>
  <h3 class="font-display text-[1.25rem] font-medium text-warm-gray-900 mb-2">{title}</h3>
  <p class="text-[0.88rem] font-light text-warm-gray-500 leading-relaxed">{description}</p>
</div>
```

---

## 6. FAQ Accordion

```astro
<div class="faq-item bg-warm-white border border-warm-gray-200 rounded-2xl overflow-hidden
            transition-[border-color] duration-300 ease-smooth">
  <button class="w-full flex items-center justify-between p-5
                  font-display text-[1.1rem] font-medium text-warm-gray-900 text-left
                  cursor-pointer transition-colors duration-300 hover:text-emerald-600"
          onclick="toggleFaq(this)">
    {question}
    <span class="w-7 h-7 flex items-center justify-center rounded-full
                 bg-cream text-warm-gray-500 text-base shrink-0
                 transition-all duration-300 ease-smooth">+</span>
  </button>
  <div class="max-h-0 overflow-hidden transition-[max-height] duration-400 ease-smooth">
    <div class="px-6 pb-6 text-[0.9rem] font-light text-warm-gray-500 leading-relaxed">
      {answer}
    </div>
  </div>
</div>
```

When open: border becomes gold-300, toggle rotates 45deg with bg-emerald-700 text-cream, max-height becomes 300px.

---

## 7. Process Steps (What to Expect)

```astro
<div class="flex gap-6 relative">
  <!-- Number -->
  <div class="shrink-0 w-12 h-12 rounded-full bg-emerald-700 text-gold-300
              flex items-center justify-center font-display text-[1.1rem] font-semibold
              relative z-10">
    {stepNumber}
  </div>

  <!-- Connecting line (not on last step) -->
  {!isLast && (
    <div class="absolute left-[23px] top-12 bottom-[-2rem] w-0.5
                bg-gradient-to-b from-emerald-700 to-warm-gray-200 z-0"></div>
  )}

  <!-- Content -->
  <div class="pt-1">
    <p class="text-[0.72rem] font-medium tracking-[0.08em] uppercase text-gold-500 mb-1">
      {duration}
    </p>
    <h3 class="font-display text-[1.2rem] font-medium text-warm-gray-900 mb-1">{title}</h3>
    <p class="text-[0.88rem] font-light text-warm-gray-500 leading-relaxed">{description}</p>
  </div>
</div>
```

---

## 8. Pricing Card

Three variants: standard, featured (gold border + "Most Popular" badge), standard.

```astro
<div class:list={[
  'bg-warm-white border rounded-3xl p-10 text-center transition-all duration-400 ease-smooth',
  featured ? 'border-gold-400 shadow-gold-sm scale-[1.02]' : 'border-warm-gray-200',
  'hover:-translate-y-1.5 hover:shadow-card',
  'relative'
]}>
  {featured && (
    <span class="absolute -top-3 left-1/2 -translate-x-1/2
                 bg-gold-500 text-emerald-900 text-[0.65rem] font-semibold
                 tracking-[0.12em] uppercase px-4 py-1 rounded-full">
      Most Popular
    </span>
  )}

  <p class="font-display text-[1.15rem] font-medium text-warm-gray-700 mb-2">{area}</p>
  <p class="font-display text-[2.8rem] font-semibold text-emerald-600 mb-1">{price}</p>
  <p class="text-[0.82rem] text-warm-gray-500 mb-6 pb-6 border-b border-warm-gray-200">{detail}</p>

  <ul class="space-y-2 mb-8 text-left">
    {features.map(f => (
      <li class="flex items-center gap-2 text-[0.85rem] text-warm-gray-700">
        <span class="text-emerald-400 shrink-0">✓</span> {f}
      </li>
    ))}
  </ul>

  <a href={bookingUrl}
     class:list={[
       'block w-full py-3 text-center text-[0.82rem] font-medium tracking-[0.1em] uppercase rounded-full transition-all duration-300 ease-smooth',
       featured
         ? 'bg-gold-500 text-emerald-900 hover:bg-gold-300 hover:-translate-y-0.5 hover:shadow-gold-sm'
         : 'border border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'
     ]}>
    Book {area} Treatment
  </a>
</div>
```

---

## 9. Blog Card

```astro
<a href={`/blog/${slug}`}
   class="bg-cream border border-warm-gray-200 rounded-3xl overflow-hidden
          transition-all duration-400 ease-smooth group
          hover:-translate-y-1.5 hover:shadow-card hover:border-gold-200">
  <div class="h-[200px] overflow-hidden">
    <img src={image} alt={imageAlt}
         class="w-full h-full object-cover transition-transform duration-500 ease-smooth
                group-hover:scale-105" />
  </div>
  <div class="p-6">
    <div class="flex items-center gap-3 mb-3">
      <span class="text-[0.68rem] font-medium tracking-[0.12em] uppercase text-gold-500">
        {category}
      </span>
      <span class="text-warm-gray-300">·</span>
      <span class="text-[0.72rem] text-warm-gray-500">{formattedDate}</span>
    </div>
    <h3 class="font-display text-[1.2rem] font-medium text-warm-gray-900 mb-2 leading-tight">
      {title}
    </h3>
    <p class="text-[0.85rem] font-light text-warm-gray-500 leading-relaxed line-clamp-2">
      {description}
    </p>
  </div>
</a>
```

---

## 10. Results Stats

4-column grid of number callouts.

```astro
<div class="text-center p-8 bg-cream rounded-3xl border border-warm-gray-200
            transition-all duration-300 ease-smooth
            hover:-translate-y-1 hover:border-gold-200">
  <p class="font-display text-[2.4rem] font-semibold text-emerald-600 mb-1 leading-none">
    {number}
  </p>
  <p class="text-[0.82rem] text-warm-gray-500 leading-snug">{label}</p>
</div>
```

---

## 11. Candidates Section

Two-column layout on dark background. Left: "Ideal Candidates" (green checks). Right: "Consider an Alternative" (gold caution).

```astro
<div class="grid md:grid-cols-2 gap-12 mt-12">
  <div>
    <h3 class="font-display text-[1.4rem] font-medium text-cream mb-6 flex items-center gap-3">
      <span class="text-emerald-300">✓</span> Ideal Candidates
    </h3>
    <ul class="space-y-3">
      {idealFor.map(item => (
        <li class="flex items-start gap-3 text-[0.9rem] font-light text-cream/70 leading-relaxed">
          <span class="text-emerald-300 shrink-0 mt-0.5">✓</span> {item}
        </li>
      ))}
    </ul>
  </div>
  <div>
    <h3 class="font-display text-[1.4rem] font-medium text-cream mb-6 flex items-center gap-3">
      <span class="text-gold-400">△</span> Consider an Alternative If
    </h3>
    <ul class="space-y-3">
      {notRecommendedFor.map(item => (
        <li class="flex items-start gap-3 text-[0.9rem] font-light text-cream/70 leading-relaxed">
          <span class="text-gold-400 shrink-0 mt-0.5">△</span> {item}
        </li>
      ))}
    </ul>
  </div>
</div>
```

---

## JavaScript Utilities

### Scroll Animation Observer (include in BaseLayout)
```javascript
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.anim').forEach(el => obs.observe(el));
```

### FAQ Toggle
```javascript
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}
```

### Nav Scroll
```javascript
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });
```
