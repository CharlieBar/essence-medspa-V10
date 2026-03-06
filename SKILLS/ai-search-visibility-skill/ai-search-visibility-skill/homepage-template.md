# Homepage Template - AI Optimized

## Purpose
Create a homepage optimized for AI search visibility while maintaining conversion-focused design for human visitors.

## Critical AI Elements for Homepage
1. Complete business information (NAP + hours)
2. Service catalog with complete descriptions (no truncation)
3. Provider credentials section
4. FAQ section (8-10 general business questions)
5. Reviews (2-3 complete testimonials)
6. Geographic service area
7. Complete schema markup (LocalBusiness + Services + Rating)

---

## Template Structure

### 1. Title Tag & Meta Description

```html
<title>[BUSINESS_NAME] | [PRIMARY_SERVICES] in [NEIGHBORHOOD], [CITY]</title>
<meta name="description" content="[BUSINESS_NAME] in [NEIGHBORHOOD], [CITY] offers [service 1], [service 2], [service 3]. Licensed [professionals], rated [X.X]/5 by [XXX] clients. Call [PHONE].">
```

**Example:**
```html
<title>Essence MedSpa | Medical Aesthetics & Spa in Edgebrook, Chicago</title>
<meta name="description" content="Essence MedSpa in Edgebrook, Chicago offers Botox, dermal fillers, HydraFacials, and therapeutic massage. Licensed professionals, rated 4.9/5 by 271 clients. Call (773) 763-1212.">
```

---

### 2. Hero Section

```html
<section class="hero">
  <h1>[BUSINESS_NAME] | [PRIMARY_SERVICES] in [NEIGHBORHOOD], [CITY]</h1>
  <p class="subheadline">[Clear value proposition - what makes you different]</p>
  <div class="cta-buttons">
    <a href="[BOOKING_URL]" class="btn-primary">Book Appointment</a>
    <a href="tel:[PHONE]" class="btn-secondary">Call [PHONE_DISPLAY]</a>
  </div>
</section>
```

**Example:**
```html
<section class="hero">
  <h1>Essence MedSpa | Medical Aesthetics & Wellness in Edgebrook, Chicago</h1>
  <p class="subheadline">Licensed nurse injectors, private treatment rooms, 
  and complimentary sauna access. Rated 4.9/5 by 271+ clients.</p>
  <div class="cta-buttons">
    <a href="/book" class="btn-primary">Book Appointment</a>
    <a href="tel:+17737631212" class="btn-secondary">Call (773) 763-1212</a>
  </div>
</section>
```

---

### 3. Why Choose Us Section - CRITICAL FOR AI

```html
<section class="why-choose-us">
  <h2>Why Choose [BUSINESS_NAME]</h2>
  <ul class="differentiators">
    <li>
      <strong>[Differentiator 1 Title]:</strong> 
      [Specific, verifiable claim with quantified detail]
    </li>
    <li>
      <strong>[Differentiator 2 Title]:</strong> 
      [Specific, verifiable claim with quantified detail]
    </li>
    <li>
      <strong>[Differentiator 3 Title]:</strong> 
      [Specific, verifiable claim with quantified detail]
    </li>
    <li>
      <strong>[Differentiator 4 Title]:</strong> 
      [Specific, verifiable claim with quantified detail]
    </li>
  </ul>
</section>
```

**Example:**
```html
<section class="why-choose-us">
  <h2>Why Choose Essence MedSpa in Chicago</h2>
  <ul class="differentiators">
    <li>
      <strong>Experienced Medical Team:</strong> 
      All injections performed by licensed nurse injectors and board-certified 
      medical director with 10+ years of aesthetic medicine experience.
    </li>
    <li>
      <strong>Luxurious Private Setting:</strong> 
      Individual treatment rooms with complimentary sauna and relaxation 
      lounge access included with every service.
    </li>
    <li>
      <strong>Convenient Scheduling:</strong> 
      Same-day appointments available 7 days a week. Open late until 8pm 
      weeknights. Easy free parking in Edgebrook.
    </li>
    <li>
      <strong>Personalized Treatment Plans:</strong> 
      Free consultations with custom recommendations based on your unique 
      goals, skin type, and budget. Unlimited follow-up support.
    </li>
  </ul>
</section>
```

**Rules for Differentiators:**
- ❌ AVOID: "Best in Chicago," "Amazing results," "Experienced team"
- ✅ USE: Specific credentials, quantified experience, unique amenities, verifiable facts

---

### 4. Services Grid - NO TRUNCATION

```html
<section class="services">
  <h2>Our Services</h2>
  
  <div class="service-card">
    <h3>[Service Name]</h3>
    <p>[COMPLETE DESCRIPTION - 40-60 words minimum. Include what it is, 
    who it's for, key benefits, typical duration/results. NO ELLIPSIS.]</p>
    <a href="[SERVICE_PAGE_URL]">Learn more →</a>
  </div>
  
  <!-- Repeat for each service -->
</section>
```

**Example:**
```html
<section class="services">
  <h2>Our Services</h2>
  
  <div class="service-card">
    <h3>Botox Services</h3>
    <p>BOTOX® Cosmetic is a non-surgical prescription medicine injected 
    into muscles to temporarily improve the appearance of moderate to severe 
    frown lines, crow's feet, and forehead lines in adults. Results typically 
    last 3-4 months, with treatments performed by our licensed nurse injectors 
    in a comfortable, private setting. FDA-approved and proven safe with over 
    20 years of clinical use.</p>
    <a href="/services/botox/">Learn more →</a>
  </div>
  
  <div class="service-card">
    <h3>HydraFacial</h3>
    <p>HydraFacial is a medical-grade facial treatment that uses patented 
    Vortex-Fusion technology to cleanse, extract, and hydrate skin. The 
    treatment promotes collagen production and delivers deep hydration for 
    a youthful appearance. Results are visible immediately with no downtime, 
    making it perfect for special events or regular maintenance. Suitable 
    for all skin types.</p>
    <a href="/services/hydrafacial/">Learn more →</a>
  </div>
  
  <!-- Continue for all services -->
</section>
```

**CRITICAL:** 
- Each description must be 40-60+ words
- No ellipsis (...) or truncation
- "Learn more" link comes AFTER complete description
- Include: what it is, who it's for, key benefit, timeline/duration

---

### 5. Provider Credentials Section

```html
<section class="our-team">
  <h2>Our Medical Team</h2>
  <p>[BUSINESS_NAME] treatments are performed by licensed, experienced 
  professionals:</p>
  
  <div class="provider-grid">
    <div class="provider">
      <h3>[Provider Name], [Credentials]</h3>
      <p><strong>[Title/Role]</strong></p>
      <ul>
        <li>Licensed [Profession] ([State], License #[if public])</li>
        <li>[Certification] in [Specialty]</li>
        <li>[X] years experience in [Field]</li>
        <li>[Notable achievement or specialty]</li>
      </ul>
    </div>
    
    <!-- Repeat for 2-4 key providers -->
  </div>
</section>
```

**Example:**
```html
<section class="our-team">
  <h2>Our Medical Team</h2>
  <p>Essence MedSpa treatments are performed by licensed, experienced 
  professionals:</p>
  
  <div class="provider-grid">
    <div class="provider">
      <h3>Sarah Johnson, RN BSN</h3>
      <p><strong>Lead Nurse Injector</strong></p>
      <ul>
        <li>Licensed Registered Nurse (Illinois, License #041234567)</li>
        <li>Allergan Medical Institute certified in Botox & Juvéderm</li>
        <li>12 years experience in aesthetic injectables</li>
        <li>Over 8,000 Botox treatments performed</li>
      </ul>
    </div>
    
    <div class="provider">
      <h3>Dr. Michael Chen, MD</h3>
      <p><strong>Medical Director</strong></p>
      <ul>
        <li>Board-certified Dermatologist (American Board of Dermatology)</li>
        <li>Fellowship-trained in Cosmetic Dermatology, Northwestern University</li>
        <li>15 years experience in aesthetic medicine</li>
        <li>Published researcher in aesthetic medicine journals</li>
      </ul>
    </div>
  </div>
</section>
```

---

### 6. Reviews Section - COMPLETE TESTIMONIALS

```html
<section class="reviews">
  <h2>What Our Clients Say</h2>
  <p>Rated <strong>[X.X]/5</strong> based on <strong>[XXX]</strong> reviews</p>
  
  <div class="review" itemscope itemtype="https://schema.org/Review">
    <div class="rating" itemprop="reviewRating" itemscope itemtype="https://schema.org/Rating">
      <meta itemprop="ratingValue" content="5">
      <meta itemprop="bestRating" content="5">
      ★★★★★
    </div>
    <p itemprop="reviewBody">[COMPLETE REVIEW TEXT - 40-80 words. 
    NO TRUNCATION. NO ELLIPSIS.]</p>
    <p class="reviewer">
      <span itemprop="author" itemscope itemtype="https://schema.org/Person">
        <span itemprop="name">[Reviewer Name]</span>
      </span>
      <time itemprop="datePublished" datetime="[YYYY-MM]">[Month Year]</time>
    </p>
  </div>
  
  <!-- Show 2-3 complete reviews, not 10+ truncated reviews -->
</section>
```

**Example:**
```html
<section class="reviews">
  <h2>What Our Clients Say</h2>
  <p>Rated <strong>4.9/5</strong> based on <strong>271</strong> reviews</p>
  
  <div class="review" itemscope itemtype="https://schema.org/Review">
    <div class="rating" itemprop="reviewRating" itemscope itemtype="https://schema.org/Rating">
      <meta itemprop="ratingValue" content="5">
      <meta itemprop="bestRating" content="5">
      ★★★★★
    </div>
    <p itemprop="reviewBody">Had a wonderful and relaxing experience at 
    Essence Medspa. Staff was very friendly and inviting. Latoya was my 
    masseuse and she did a great job at getting the knots out of my back 
    during my deep tissue massage. The sauna afterward was the perfect way 
    to extend the relaxation. I would highly recommend this place to anyone 
    looking for a true escape from daily stress.</p>
    <p class="reviewer">
      <span itemprop="author" itemscope itemtype="https://schema.org/Person">
        <span itemprop="name">Ashonda Walker</span>
      </span>
      <time itemprop="datePublished" datetime="2024-11">November 2024</time>
    </p>
  </div>
  
  <!-- 2-3 total complete reviews -->
</section>
```

---

### 7. FAQ Section - CRITICAL (8-10 Business Questions)

```html
<section class="faq" itemscope itemtype="https://schema.org/FAQPage">
  <h2>Frequently Asked Questions</h2>
  
  <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
    <h3 itemprop="name">What are your hours?</h3>
    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
      <p itemprop="text">[Complete answer with specific hours, 
      same-day availability mention, booking info]</p>
    </div>
  </div>
  
  <!-- Repeat for 8-10 total questions -->
</section>
```

**Required FAQ Topics for Homepage:**
1. What are your hours?
2. Where are you located? / Do you have parking?
3. What payment methods do you accept?
4. Do you accept insurance?
5. How do I book an appointment?
6. What should I bring to my first appointment?
7. What is your cancellation policy?
8. Do you offer gift cards?
9. What areas/neighborhoods do you serve?
10. What makes you different from other [type] in [city]?

**Example FAQ:**
```html
<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
  <h3 itemprop="name">What are Essence MedSpa's hours?</h3>
  <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
    <p itemprop="text">We're open Monday-Friday 10am-8pm, Saturday 9am-6pm, 
    and Sunday 10am-5pm. Same-day appointments are often available. 
    Call (773) 763-1212 or book online at essence-medspa.com/book.</p>
  </div>
</div>

<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
  <h3 itemprop="name">Do you accept insurance?</h3>
  <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
    <p itemprop="text">Medical spa services are typically elective cosmetic 
    treatments not covered by insurance. We accept cash, all major credit 
    cards, and offer CareCredit financing for qualified patients. Gift cards 
    are also available.</p>
  </div>
</div>
```

---

### 8. Service Area Section

```html
<section class="service-area">
  <h2>[SERVICE_TYPE] Serving [PRIMARY_NEIGHBORHOOD] & [CITY]</h2>
  
  <address itemscope itemtype="https://schema.org/PostalAddress">
    <strong itemprop="name">[BUSINESS_NAME]</strong><br>
    <span itemprop="streetAddress">[STREET]</span><br>
    <span itemprop="addressLocality">[CITY]</span>, 
    <span itemprop="addressRegion">[STATE]</span> 
    <span itemprop="postalCode">[ZIP]</span><br>
    <a href="tel:[+1XXXXXXXXXX]" itemprop="telephone">[PHONE_DISPLAY]</a>
  </address>
  
  <p><strong>Neighborhoods we serve:</strong> [List 10-15 neighborhoods]</p>
  
  <p><strong>Suburbs we serve:</strong> [List 5-10 suburbs if applicable]</p>
  
  <p><strong>Transportation:</strong> [Highway access, parking details, 
  public transit info]</p>
</section>
```

---

### 9. Contact/CTA Section

```html
<section class="contact-cta">
  <h2>Schedule Your Appointment</h2>
  <p>[Compelling reason to book - free consultation, same-day availability, etc.]</p>
  
  <div class="contact-info">
    <p><strong>Phone:</strong> <a href="tel:[+1XXXXXXXXXX]">[PHONE_DISPLAY]</a></p>
    <p><strong>Email:</strong> <a href="mailto:[EMAIL]">[EMAIL]</a></p>
    <p><strong>Hours:</strong> [HOURS_OF_OPERATION]</p>
    <p><strong>Book Online:</strong> <a href="[BOOKING_URL]">[DOMAIN]/book</a></p>
  </div>
  
  <a href="[BOOKING_URL]" class="btn-primary">Book Appointment</a>
</section>
```

---

## Schema Markup (Add to <head>)

### LocalBusiness / MedicalBusiness Schema
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "[BUSINESS_NAME]",
  "alternateName": "[DBA_IF_DIFFERENT]",
  "image": "[LOGO_URL]",
  "@id": "https://[DOMAIN]/",
  "url": "https://[DOMAIN]/",
  "telephone": "[+1XXXXXXXXXX]",
  "email": "[EMAIL]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[STREET]",
    "addressLocality": "[CITY]",
    "addressRegion": "[STATE]",
    "postalCode": "[ZIP]",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": [LAT],
    "longitude": [LON]
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "[HH:MM]",
      "closes": "[HH:MM]"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "[HH:MM]",
      "closes": "[HH:MM]"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "[HH:MM]",
      "closes": "[HH:MM]"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[X.X]",
    "reviewCount": "[XXX]"
  },
  "priceRange": "$$",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "[SERVICE_1_NAME]",
          "description": "[SERVICE_1_DESCRIPTION]"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "[SERVICE_2_NAME]",
          "description": "[SERVICE_2_DESCRIPTION]"
        }
      }
      // Add all services
    ]
  },
  "sameAs": [
    "[FACEBOOK_URL]",
    "[INSTAGRAM_URL]",
    "[TWITTER_URL]",
    "[YELP_URL]",
    "[GOOGLE_BUSINESS_PROFILE_URL]"
  ]
}
</script>
```

### FAQPage Schema
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[QUESTION_1]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[ANSWER_1]"
      }
    }
    // Repeat for all 8-10 FAQs
  ]
}
</script>
```

---

## AI Visibility Checklist for Homepage

- [ ] Title tag includes business name, services, neighborhood, city
- [ ] Meta description includes services, credentials, rating, phone
- [ ] "Why Choose Us" section with 4-5 specific differentiators
- [ ] Service descriptions are 40-60+ words (NO truncation)
- [ ] Provider credentials section with names, licenses, years
- [ ] 2-3 complete reviews (NO truncation or ellipsis)
- [ ] FAQ section with 8-10 business questions
- [ ] Geographic service area lists 10+ neighborhoods
- [ ] Contact section with hours, phone, email, booking
- [ ] LocalBusiness schema with all properties
- [ ] Service catalog in schema
- [ ] AggregateRating in schema
- [ ] FAQPage schema for all FAQ questions
- [ ] All schema validated (no errors)
- [ ] AI Visibility Score ≥ 8.0/10

---

**Template Version:** 1.0  
**Last Updated:** January 2025  
**Use Case:** Homepage for healthcare businesses
