# Service Page Template - AI Optimized

## Template Variables
Replace these placeholders with actual content:
- `[SERVICE_NAME]` - e.g., "Botox Injections"
- `[BUSINESS_NAME]` - e.g., "Essence MedSpa"
- `[NEIGHBORHOOD]` - e.g., "Edgebrook"
- `[CITY]` - e.g., "Chicago"
- `[STATE]` - e.g., "IL"
- `[PRICE]` - e.g., "$12 per unit"
- `[TREATMENT_TIME]` - e.g., "10-15 minutes"
- `[RESULTS_TIMELINE]` - e.g., "3-7 days"
- `[DURATION]` - e.g., "3-4 months"

---

## Page Structure

### 1. Title Tag & Meta Description
```html
<title>[SERVICE_NAME] [CITY] | [PRICE] | Licensed [PROVIDERS] | [BUSINESS_NAME]</title>
<meta name="description" content="[SERVICE_NAME] at [BUSINESS_NAME] in [NEIGHBORHOOD], [CITY]. Licensed [PROVIDER_TYPE], [PRICE], [TREATMENT_TIME] treatment, results in [RESULTS_TIMELINE]. Call [PHONE].">
<link rel="canonical" href="https://[DOMAIN]/services/[service-slug]/">
```

**Example:**
```html
<title>Botox Injections Chicago | $12/Unit | Licensed RNs | Essence MedSpa</title>
<meta name="description" content="Botox at Essence MedSpa in Edgebrook, Chicago. Licensed nurse injectors, $12-14/unit, 10-15 min treatment, results in 3-7 days. Call (773) 763-1212.">
```

---

### 2. H1 Heading
```html
<h1>[SERVICE_NAME] in [NEIGHBORHOOD], [CITY], [STATE]</h1>
```

**Example:**
```html
<h1>Botox Injections in Edgebrook, Chicago, IL</h1>
```

---

### 3. Introduction Section (2-3 Paragraphs)

**First Paragraph: What + Who + Benefit**
```
[SERVICE_NAME] is [medical definition in 1-2 sentences]. At [BUSINESS_NAME] 
in [NEIGHBORHOOD], [CITY], [SERVICE_NAME] treatments are performed by 
[licensed provider type] with [certification/credentials] and [X] years 
of experience.

**Quick Facts:**
- **Treatment time:** [X] minutes
- **Recovery time:** [none/X hours/X days]
- **Results visible in:** [X] days/weeks
- **Duration of results:** [X] months/years
- **Price:** [$ or $range]
- **Provider:** Licensed [type] with [certification]
```

**Example:**
```
Botox is an FDA-approved injectable treatment that temporarily relaxes 
facial muscles to smooth moderate to severe wrinkles and prevent new 
lines from forming. At Essence MedSpa in Edgebrook, Chicago, Botox 
treatments are performed by licensed nurse injectors with Allergan 
certification and over 10 years of aesthetic medicine experience.

**Quick Facts:**
- **Treatment time:** 10-15 minutes
- **Recovery time:** None (return to normal activities immediately)
- **Results visible in:** 3-7 days
- **Duration of results:** 3-4 months
- **Price:** $12-14 per unit (most areas 20-40 units)
- **Provider:** Licensed RN with Allergan Medical Institute certification
```

---

### 4. What Does [SERVICE] Treat? Section

```html
<h2>What Does [SERVICE_NAME] Treat?</h2>

<p>[SERVICE_NAME] is FDA-approved/commonly used for the following 
conditions and concerns:</p>

<h3>FDA-Approved Uses</h3>
<ul>
  <li><strong>[Condition 1]</strong> - [Description] ([X] units, $[price])</li>
  <li><strong>[Condition 2]</strong> - [Description] ([X] units, $[price])</li>
  <li><strong>[Condition 3]</strong> - [Description] ([X] units, $[price])</li>
</ul>

<h3>Additional Uses</h3>
<ul>
  <li>[Condition 4] ([X] units)</li>
  <li>[Condition 5] ([X] units)</li>
  <li>[Condition 6] ([X] units)</li>
</ul>
```

**Example:**
```html
<h2>What Does Botox Treat?</h2>

<p>Botox is FDA-approved for three primary facial areas and commonly 
used off-label for additional aesthetic and medical concerns:</p>

<h3>FDA-Approved Areas</h3>
<ul>
  <li><strong>Forehead lines</strong> - Horizontal wrinkles across 
  forehead (10-20 units, $120-$240)</li>
  <li><strong>Crow's feet</strong> - Lines around outer eyes when 
  smiling (12-24 units both sides, $144-$288)</li>
  <li><strong>Frown lines (glabella)</strong> - Vertical lines between 
  eyebrows (20-30 units, $240-$360)</li>
</ul>

<h3>Additional Uses</h3>
<ul>
  <li>Bunny lines on nose (4-8 units)</li>
  <li>Lip flip for fuller upper lip (2-4 units)</li>
  <li>Gummy smile correction (2-4 units)</li>
  <li>Jawline slimming / TMJ relief (25-50 units per side)</li>
  <li>Neck bands / platysmal bands (25-50 units)</li>
  <li>Excessive sweating / hyperhidrosis (50 units per underarm)</li>
</ul>
```

---

### 5. Pricing Section - CRITICAL FOR AI

```html
<h2>How Much Does [SERVICE_NAME] Cost in [CITY]?</h2>

<p>[SERVICE_NAME] pricing in [CITY] typically ranges from [$X-$Y] 
depending on the provider, location, and treatment area. At [BUSINESS_NAME], 
[SERVICE_NAME] is priced at <strong>[$PRICE]</strong>.</p>

<table>
  <thead>
    <tr>
      <th>Treatment Area</th>
      <th>Typical Units/Amount Needed</th>
      <th>Price Range at [BUSINESS_NAME]</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>[Area 1]</td>
      <td>[X-Y units]</td>
      <td>$[LOW]-$[HIGH]</td>
    </tr>
    <tr>
      <td>[Area 2]</td>
      <td>[X-Y units]</td>
      <td>$[LOW]-$[HIGH]</td>
    </tr>
    <tr>
      <td>[Area 3]</td>
      <td>[X-Y units]</td>
      <td>$[LOW]-$[HIGH]</td>
    </tr>
  </tbody>
</table>

<p>We offer a <strong>free consultation</strong> to assess your 
specific needs and provide an exact quote. [Payment options: cash, 
credit, CareCredit financing, etc.]</p>
```

---

### 6. What to Expect Section

```html
<h2>What to Expect During Your [SERVICE_NAME] Appointment</h2>

<h3>Before Treatment ([X] minutes)</h3>
<p>Your appointment begins with a [duration] consultation where we:</p>
<ul>
  <li>[Consultation step 1]</li>
  <li>[Consultation step 2]</li>
  <li>[Consultation step 3]</li>
  <li>[Consultation step 4]</li>
</ul>

<h3>During Treatment ([X] minutes)</h3>
<p>The [treatment type] process is [quick/comfortable/etc.]:</p>
<ul>
  <li>[Treatment step 1]</li>
  <li>[Treatment step 2]</li>
  <li>[Treatment step 3]</li>
  <li>[Sensation description]</li>
</ul>

<h3>After Treatment</h3>
<p>Post-treatment care is minimal:</p>
<ul>
  <li>[Aftercare instruction 1]</li>
  <li>[Aftercare instruction 2]</li>
  <li>[Aftercare instruction 3]</li>
  <li>Results begin appearing in [timeframe]</li>
  <li>Full results visible at [timeframe]</li>
</ul>
```

**Example:**
```html
<h2>What to Expect During Your Botox Appointment</h2>

<h3>Before Treatment (10-15 minutes)</h3>
<p>Your appointment begins with a consultation where we:</p>
<ul>
  <li>Discuss your aesthetic goals and areas of concern</li>
  <li>Examine your facial anatomy and muscle movement patterns</li>
  <li>Determine optimal injection points and units needed</li>
  <li>Review your medical history and any contraindications</li>
  <li>Take before photos for comparison</li>
</ul>

<h3>During Treatment (5-10 minutes)</h3>
<p>The injection process is quick and relatively painless:</p>
<ul>
  <li>Skin is cleansed and may be numbed with ice or topical cream</li>
  <li>Botox is injected using an ultra-fine needle</li>
  <li>Most patients describe a slight pinching or mosquito bite sensation</li>
  <li>Typically 5-15 injection points depending on areas treated</li>
  <li>No anesthesia or sedation required</li>
</ul>

<h3>After Treatment</h3>
<p>Post-treatment care is minimal:</p>
<ul>
  <li>Return to normal activities immediately</li>
  <li>Avoid rubbing or massaging treated areas for 24 hours</li>
  <li>Stay upright (don't lie down) for 4 hours</li>
  <li>Avoid intense exercise for 24 hours</li>
  <li>Results begin appearing in 3-7 days</li>
  <li>Full results visible at 14 days</li>
</ul>
```

---

### 7. FAQ Section - CRITICAL FOR AI (Minimum 8-12 Questions)

```html
<section itemscope itemtype="https://schema.org/FAQPage">
  <h2>Frequently Asked Questions About [SERVICE_NAME]</h2>
  
  <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
    <h3 itemprop="name">[Question 1: How long does it last?]</h3>
    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
      <p itemprop="text">[50-100 word answer with specific timeline, 
      factors, and recommendations]</p>
    </div>
  </div>
  
  <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
    <h3 itemprop="name">[Question 2: Does it hurt?]</h3>
    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
      <p itemprop="text">[50-100 word answer describing sensation, 
      pain management options]</p>
    </div>
  </div>
  
  <!-- Repeat for minimum 8-12 total questions -->
</section>
```

**Required FAQ Topics:**
1. How long does [service] last?
2. Does [service] hurt? / What does it feel like?
3. What are the side effects of [service]?
4. Who should not get [service]?
5. When will I see results from [service]?
6. How often do I need [service] treatments?
7. What's the difference between [service] and [alternative]?
8. Do you accept insurance / offer financing?
9. Can I combine [service] with other treatments?
10. How do I prepare for my [service] appointment?
11. At what age should I start [service]?
12. How much does [service] cost?

---

### 8. Provider Credentials Section

```html
<h2>Who Performs [SERVICE_NAME] at [BUSINESS_NAME]?</h2>

<p>All [SERVICE_NAME] treatments at [BUSINESS_NAME] are performed by 
licensed medical professionals with extensive training in [specialty]:</p>

<div class="provider">
  <h3>[Provider Name], [Credentials]</h3>
  <p><strong>[Title/Role]</strong></p>
  <ul>
    <li>Licensed [Profession] ([State], License #[NUMBER if public])</li>
    <li>[Certification Body] certified in [Specialty]</li>
    <li>[X] years experience in [Field]</li>
    <li>Over [X,XXX] [procedures] performed</li>
    <li>Advanced training in [Specific Techniques]</li>
    <li>Member, [Professional Organization]</li>
  </ul>
</div>

<!-- Repeat for 2-3 key providers -->
```

---

### 9. Location & Service Area Section

```html
<h2>[SERVICE_NAME] Near Me - [NEIGHBORHOOD], [CITY]</h2>

<p>[BUSINESS_NAME] is conveniently located in [NEIGHBORHOOD], [AREA] 
[CITY], and serves patients from throughout the [region]:</p>

<address itemscope itemtype="https://schema.org/PostalAddress">
  <strong itemprop="name">[BUSINESS_NAME]</strong><br>
  <span itemprop="streetAddress">[STREET ADDRESS]</span><br>
  <span itemprop="addressLocality">[CITY]</span>, 
  <span itemprop="addressRegion">[STATE]</span> 
  <span itemprop="postalCode">[ZIP]</span><br>
  <a href="tel:[+1XXXXXXXXXX]" itemprop="telephone">[PHONE_DISPLAY]</a>
</address>

<p><strong>Neighborhoods we serve:</strong> [Neighborhood 1], [Neighborhood 2], 
[Neighborhood 3], [Neighborhood 4], [Neighborhood 5], [Neighborhood 6], 
[Neighborhood 7], [Neighborhood 8], [Neighborhood 9], [Neighborhood 10]</p>

<p><strong>Suburbs we serve:</strong> [Suburb 1], [Suburb 2], [Suburb 3], 
[Suburb 4], [Suburb 5]</p>

<p><strong>Transportation:</strong> Easily accessible from [Highway/Interstate]. 
[Parking details]. [Public transit details].</p>
```

---

### 10. Call-to-Action Section

```html
<h2>Schedule Your [SERVICE_NAME] Consultation</h2>

<p>Ready to [benefit statement]? [BUSINESS_NAME] offers complimentary 
[SERVICE_NAME] consultations with our licensed [provider type].</p>

<p><strong>Call:</strong> <a href="tel:[+1XXXXXXXXXX]">[PHONE_DISPLAY]</a><br>
<strong>Hours:</strong> [HOURS_OF_OPERATION]<br>
<strong>Book online:</strong> <a href="[BOOKING_URL]">[DOMAIN]/book</a></p>

<p>Same-day appointments often available. [Additional benefits: free 
parking, private rooms, etc.]</p>
```

---

## Schema Markup (Add to <head> Section)

### Service Schema
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "[SERVICE_TYPE]",
  "name": "[SERVICE_NAME]",
  "description": "[FULL_DESCRIPTION_2-3_SENTENCES]",
  "provider": {
    "@type": "MedicalBusiness",
    "name": "[BUSINESS_NAME]",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "[STREET]",
      "addressLocality": "[CITY]",
      "addressRegion": "[STATE]",
      "postalCode": "[ZIP]"
    },
    "telephone": "[+1XXXXXXXXXX]"
  },
  "areaServed": {
    "@type": "City",
    "name": "[CITY]"
  },
  "offers": {
    "@type": "Offer",
    "price": "[PRICE_NUMBER]",
    "priceCurrency": "USD",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "[PRICE_NUMBER]",
      "priceCurrency": "USD",
      "unitText": "[UNIT_TEXT]"
    }
  }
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
        "text": "[ANSWER_1_FULL_TEXT]"
      }
    },
    {
      "@type": "Question",
      "name": "[QUESTION_2]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[ANSWER_2_FULL_TEXT]"
      }
    }
    // Repeat for all FAQ questions (minimum 8)
  ]
}
</script>
```

### Breadcrumb Schema (if applicable)
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://[DOMAIN]/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://[DOMAIN]/services/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "[SERVICE_NAME]",
      "item": "https://[DOMAIN]/services/[service-slug]/"
    }
  ]
}
</script>
```

---

## Checklist Before Publishing

- [ ] Title tag includes location + service + differentiator
- [ ] Meta description 150-160 characters with key facts
- [ ] H1 includes service + location
- [ ] Introduction paragraph answers "what, who, benefit"
- [ ] Quick facts box present
- [ ] Service descriptions complete (no truncation)
- [ ] Pricing table with specific numbers or clear ranges
- [ ] FAQ section has minimum 8 questions
- [ ] FAQ answers are 50-100 words each
- [ ] Schema markup added (Service + FAQPage)
- [ ] Provider credentials listed with specifics
- [ ] Geographic service area defined (10+ neighborhoods)
- [ ] CTA section with hours, phone, booking link
- [ ] All schema validated at search.google.com/test/rich-results
- [ ] AI Visibility Score ≥ 8.0/10

---

**Template Version:** 1.0  
**Last Updated:** January 2025  
**Compatible With:** All healthcare service types
