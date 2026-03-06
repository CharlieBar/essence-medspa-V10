# AI Search Visibility Skill

## Meta Information
**Skill ID:** `ai-search-visibility`  
**Version:** 1.0.0  
**Created:** January 2025  
**Author:** Islam (Healthcare Website Developer)  
**Compatible With:** Claude Chat, Claude Code, Claude API  
**Industry Focus:** Healthcare (Medical Spa, Workers' Comp, Home Healthcare)  
**Dependencies:** Works standalone or integrates with `seo-optimized-content`, `service-page-generator`, `medspa-astro-builder`

---

## Purpose

Ensure all web content (pages, blogs, landing pages, service pages) is optimized for AI-powered search systems including ChatGPT Search, Perplexity, Claude, Bing Copilot, and Google AI Overviews through:

- **Structured data** (Schema.org markup) for machine parsing
- **Semantic completeness** (no truncated content requiring clicks)
- **Citability** (specific facts AI systems can quote with confidence)
- **Question-answer format** (FAQ sections, Q&A structure)
- **Authority signals** (credentials, certifications, expertise)

**Core Philosophy:** AI systems cite sources they trust. Trust comes from complete, specific, verifiable information with proper semantic structure.

---

## When to Trigger This Skill

### Automatic Triggers (Always Use)
- Creating new web pages or landing pages
- Writing service descriptions or treatment pages  
- Drafting blog articles or medical content
- Generating FAQ sections
- Creating homepage or location pages
- Building schema markup
- **ANY web content creation or editing**

### Manual Triggers (Use When Requested)
- Auditing existing pages for AI visibility
- Scoring content against AI visibility metrics
- Generating schema markup for existing content
- Reviewing competitor pages for AI optimization gaps

### Integration Triggers
- When `service-page-generator` skill is invoked → Apply AI visibility templates
- When `seo-optimized-content` skill is invoked → Add AI-specific optimizations
- When `medspa-astro-builder` skill is invoked → Include schema utilities
- When WordPress theme development → Embed schema in templates

---

## The 8 Pillars of AI Search Visibility

### 1. Structured Data (Schema.org) - CRITICAL
**Why:** AI systems parse structured data FIRST before attempting text extraction. Schema provides machine-readable facts.

**Required Schemas by Page Type:**

**Homepage:**
- `LocalBusiness` or `MedicalBusiness` (with all properties)
- `aggregateRating` (if reviews exist)
- `hasOfferCatalog` (service listings)
- `openingHoursSpecification`
- `geo` coordinates
- `sameAs` (social media profiles)

**Service Page:**
- `Service` or `MedicalProcedure`
- `FAQPage` (minimum 8 questions)
- `MedicalWebPage` (if medical content)
- `Offer` (pricing if available)

**Blog Article:**
- `Article` or `MedicalWebPage`
- `Person` (author with credentials)
- `FAQPage` (if FAQs included)
- `datePublished` and `dateModified`

**Location Page:**
- `MedicalBusiness` (specific branch)
- Branch-specific services
- Local opening hours and contact

**Implementation:** All schemas in JSON-LD format in `<head>` section.

---

### 2. Semantic Completeness - CRITICAL
**Principle:** Every section must answer its implicit question completely WITHOUT requiring clicks.

**BAD Example (Truncated):**
```html
<p>Our Botox treatments deliver amazing results. 
   Patients love the natural-looking transformation... 
   <a href="/botox">Learn more</a></p>
```
**Why Bad:** AI sees incomplete information, skips as unreliable source.

**GOOD Example (Complete):**
```html
<p>Botox treatments at Essence MedSpa are performed by licensed 
nurse injectors with Allergan certification, priced at $12-14 per unit, 
take 10-15 minutes with no downtime, and deliver visible results within 
3-7 days that last 3-4 months. Common treatment areas include forehead 
lines (10-20 units), crow's feet (12-24 units), and frown lines 
(20-30 units).</p>
```
**Why Good:** AI can extract and cite specific facts: pricing, timeline, credentials, areas.

**Rules:**
- Minimum 40-60 words for service descriptions
- No ellipsis (...) or truncation
- "Learn more" links come AFTER complete information
- Every claim has supporting details

---

### 3. Question-Answer Format - CRITICAL
**Principle:** Structure content around user questions. AI systems are answering questions.

**Header Structure:**
- ❌ BAD: `<h2>Pricing Information</h2>`
- ✅ GOOD: `<h2>How Much Does Botox Cost in Chicago?</h2>`

**FAQ Requirements:**
- **Minimum 8 questions** per service page
- **50-100 words per answer** (complete, citable)
- **Schema markup** on every Q&A pair
- **Target common queries:** "How long," "How much," "Does it hurt," "Who should/shouldn't," "When will I see results"

**FAQ Schema Template:**
```html
<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
  <h3 itemprop="name">How long does Botox last?</h3>
  <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
    <p itemprop="text">Botox results typically last 3-4 months. Some 
    patients experience effects for up to 5-6 months, especially with 
    repeated treatments as facial muscles become trained to relax. We 
    recommend scheduling maintenance appointments every 3-4 months to 
    sustain optimal results.</p>
  </div>
</div>
```

---

### 4. Specificity Over Generic Claims - HIGH
**Principle:** AI systems cite facts, not marketing fluff.

**Generic Claims (AI Ignores):**
- "Experienced team"
- "Best in Chicago"
- "Affordable prices"
- "Amazing results"
- "State-of-the-art facility"

**Specific Facts (AI Cites):**
- "Licensed nurse injectors with 12 years experience"
- "Rated 4.9/5 stars by 271 patients on Google"
- "$12-14 per unit (market average $15-18)"
- "3-4 month duration, 3-7 day onset"
- "Private treatment rooms with complimentary sauna access"

**Specificity Checklist:**
- [ ] Provider names and credentials
- [ ] License numbers and certifications
- [ ] Years of experience (quantified)
- [ ] Number of procedures performed
- [ ] Exact prices or clear ranges
- [ ] Treatment durations (minutes/hours)
- [ ] Results timelines (days/weeks/months)
- [ ] Geographic specificity (neighborhoods, not just city)

---

### 5. Entity Consistency - MEDIUM-HIGH
**Principle:** AI systems build trust through consistent entity references.

**Entity Components (NAP + Brand):**
- **Name:** Use ONE official business name everywhere
- **Address:** Exact same format across all pages
- **Phone:** Standardized format (recommend E.164: +17737631212)
- **Brand Voice:** Consistent terminology

**Example - Essence MedSpa Standardization:**
- ✅ Official Name: "Essence MedSpa"
- ✅ Address: "6413 N Kinzua Ave, Chicago, IL 60646"
- ✅ Phone: "(773) 763-1212" (display) / "+17737631212" (schema)
- ❌ Avoid: "Essence Med Spa", "Essence Med Spa and Wellness Center", "Essence Medical Spa"

**Where to Standardize:**
- Title tags
- Schema markup
- Footer copyright
- All heading references
- Google Business Profile (must match exactly)
- Social media profiles

---

### 6. Authority Signals - MEDIUM-HIGH
**Principle:** Credentials build trust. AI systems prioritize licensed medical professionals.

**Provider Credential Template:**
```html
<div class="provider">
  <h3>[Full Name], [Credentials]</h3>
  <p><strong>[Title/Role]</strong></p>
  <ul>
    <li>Licensed [Profession] ([State], License #[NUMBER])</li>
    <li>[Certification Body] certified in [Specialty]</li>
    <li>[X] years experience in [Field]</li>
    <li>Over [X,XXX] [procedures] performed</li>
    <li>Advanced training in [Specific Techniques]</li>
    <li>Member, [Professional Organization]</li>
  </ul>
</div>
```

**Example:**
```html
<div class="provider">
  <h3>Sarah Johnson, RN BSN</h3>
  <p><strong>Lead Nurse Injector</strong></p>
  <ul>
    <li>Licensed Registered Nurse (Illinois, License #041234567)</li>
    <li>Allergan Medical Institute certified in Botox and Juvéderm</li>
    <li>12 years experience in aesthetic injectables</li>
    <li>Over 8,000 Botox treatments performed</li>
    <li>Advanced training in facial anatomy and micro-injection techniques</li>
    <li>Member, American Society of Plastic Surgical Nurses (ASPSN)</li>
  </ul>
</div>
```

**Authority Schema:**
```json
{
  "@type": "Person",
  "name": "Sarah Johnson",
  "jobTitle": "Lead Nurse Injector",
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional License",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Illinois Department of Financial and Professional Regulation"
      }
    }
  ]
}
```

---

### 7. Pricing Transparency - MEDIUM
**Principle:** AI systems love specific numbers.

**Pricing Display Levels (Best to Worst):**

1. **Exact Pricing (Best):**
   - "$12 per unit"
   - "$175 for 50-minute HydraFacial"
   - "$450 for package of 3 sessions"

2. **Clear Ranges (Good):**
   - "$12-14 per unit depending on treatment area"
   - "$175-275 based on customizations"
   - "Forehead: $120-240 (10-20 units at $12/unit)"

3. **Market Context (Acceptable):**
   - "Botox in Chicago typically ranges $10-20/unit. At Essence MedSpa: $12/unit."

4. **Vague (AI Ignores):**
   - "Affordable pricing"
   - "Competitive rates"
   - "Contact us for quote"

**Pricing Table Template:**
```html
<table>
  <thead>
    <tr>
      <th>Treatment Area</th>
      <th>Typical Units Needed</th>
      <th>Price Range</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Forehead lines</td>
      <td>10-20 units</td>
      <td>$120-$240</td>
    </tr>
    <tr>
      <td>Crow's feet (both eyes)</td>
      <td>12-24 units</td>
      <td>$144-$288</td>
    </tr>
    <tr>
      <td>Frown lines (glabella)</td>
      <td>20-30 units</td>
      <td>$240-$360</td>
    </tr>
  </tbody>
</table>
```

**Pricing Schema:**
```json
{
  "@type": "Offer",
  "price": "12",
  "priceCurrency": "USD",
  "priceSpecification": {
    "@type": "UnitPriceSpecification",
    "price": "12",
    "priceCurrency": "USD",
    "unitText": "per unit"
  }
}
```

---

### 8. Geographic Specificity - MEDIUM
**Principle:** "Chicago" is vague. Name specific neighborhoods AI can verify.

**Geographic Hierarchy:**
1. **Primary Location:** Edgebrook, Chicago, IL 60646
2. **Immediate Neighborhoods:** Sauganash, Lincoln Square, North Park
3. **Broader Service Area:** List 10-15 neighborhoods
4. **Suburbs:** Nearby suburbs if applicable
5. **Transportation:** Major highways, public transit

**Geographic Content Template:**
```html
<section>
  <h2>[Service] Near Me - [Neighborhood], [City]</h2>
  
  <address itemscope itemtype="https://schema.org/PostalAddress">
    <strong itemprop="name">Essence MedSpa</strong><br>
    <span itemprop="streetAddress">6413 N Kinzua Ave</span><br>
    <span itemprop="addressLocality">Chicago</span>, 
    <span itemprop="addressRegion">IL</span> 
    <span itemprop="postalCode">60646</span><br>
    <a href="tel:+17737631212" itemprop="telephone">(773) 763-1212</a>
  </address>
  
  <p><strong>Neighborhoods we serve:</strong> Edgebrook, Sauganash, 
  Lincoln Square, North Park, Albany Park, Forest Glen, Jefferson Park, 
  Ravenswood, Peterson Park, West Ridge, Lincoln Park, Lakeview, 
  Andersonville, Uptown, Rogers Park</p>
  
  <p><strong>Suburbs we serve:</strong> Skokie, Lincolnwood, Niles, 
  Morton Grove, Wilmette, Evanston, Park Ridge, Des Plaines, Glenview</p>
  
  <p><strong>Transportation:</strong> Easily accessible from I-94 
  (Edens Expressway). Free parking available. Near CTA Brown Line 
  (Kedzie stop).</p>
</section>
```

---

## Content Templates

### Service Page Template (Complete)

**File:** `/templates/service-page-template.md`

**Structure:**
1. **H1:** [Service Name] in [Location/Neighborhood]
2. **Introduction Paragraph** (2-3 sentences):
   - What is it? (specific medical definition)
   - Who performs it? (credentials)
   - Key benefit/outcome
3. **Quick Facts Box:**
   - Treatment time: [X minutes]
   - Recovery time: [none/X hours/X days]
   - Results visible: [X days/weeks]
   - Duration of results: [X months/years]
   - Price: [$X-X or $X/unit]
4. **"What Does [Service] Treat?"** Section
   - Specific conditions/concerns (bulleted list)
   - FDA-approved uses
   - Off-label uses (if applicable, with disclaimer)
5. **"How Much Does [Service] Cost in [City]?"** Section
   - Market range context
   - Your specific pricing
   - Price breakdown table by area/units
   - Package/membership options
6. **"What to Expect During [Service]"** Section
   - **Before Treatment:** Consultation details (10-15 min, what's discussed)
   - **During Treatment:** Step-by-step process (5-10 min, what patient feels)
   - **After Treatment:** Aftercare instructions, timeline to results
7. **FAQ Section** (minimum 8-12 questions):
   - How long does it last?
   - Does it hurt? / What does it feel like?
   - What are the side effects?
   - Who should not get this treatment?
   - When will I see results?
   - How often do I need treatments?
   - What's the difference between [This] and [Alternative]?
   - Do you accept insurance / offer financing?
   - Can I combine this with other treatments?
   - How do I prepare for my appointment?
8. **"Who Performs [Service] at [Business]?"** Section
   - Provider credentials (names, licenses, certifications, experience)
9. **Location / Service Area** Section
10. **Call-to-Action** (Schedule consultation)
11. **Schema Markup:** Service + FAQPage + LocalBusiness references

---

### Homepage Template

**Structure:**
1. **Hero Section:**
   - H1: [Business Name] | [Primary Services] in [Neighborhood], [City]
   - Subheadline: Clear value proposition
   - CTA: Book Now / Call / Free Consultation
2. **"Why Choose [Business]"** Section (4-5 differentiators):
   - Specific, verifiable claims (not generic "best" claims)
   - Example: "Licensed medical professionals with 10+ years experience"
3. **Services Grid:**
   - Each service: H3 + 40-60 word complete description
   - NO truncation with ellipsis
   - [Learn more →] link AFTER complete description
4. **Provider Credentials** Section:
   - Key team members with credentials
5. **Reviews Section:**
   - 2-3 COMPLETE testimonials (no truncation)
   - Star rating + total review count
   - Names and dates
6. **FAQ Section** (8-10 questions):
   - General business questions (hours, parking, payment, etc.)
7. **Service Area** Section:
   - Map or neighborhood list
8. **Contact Section:**
   - Hours, phone, email, address
   - Booking CTA
9. **Schema Markup:** LocalBusiness + Service catalog + AggregateRating

---

### Blog Article Template

**Structure:**
1. **H1:** Question-based title
   - Example: "How Long Does Botox Last? Complete Timeline & Factors That Affect Duration"
2. **Introduction (2-3 paragraphs):**
   - **First sentence = Direct answer to title question**
   - Context and why it matters
   - What reader will learn
3. **Table of Contents** (jump links):
   - Auto-generated from H2 headers
4. **Main Content Sections (H2 as questions):**
   - Each section answers a specific sub-question
   - 200-400 words per section
   - Include tables, lists for scannability
5. **"Expert Insight" Boxes:**
   - Quotes from named providers with credentials
6. **FAQ Section** (6-10 questions):
   - Related questions not covered in main content
7. **Related Services** Section:
   - Links to service pages
8. **CTA:** Schedule consultation
9. **Schema Markup:** Article + FAQPage + Author with credentials

---

## Schema Generation Library

### Core Schema Templates

**File:** `/schemas/core-schemas.json`

**1. LocalBusiness / MedicalBusiness**
```json
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "[BUSINESS_NAME]",
  "alternateName": "[DBA_NAME]",
  "image": "[LOGO_URL]",
  "@id": "[WEBSITE_URL]",
  "url": "[WEBSITE_URL]",
  "telephone": "[PHONE_E164]",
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
      "opens": "[OPEN_TIME]",
      "closes": "[CLOSE_TIME]"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[RATING]",
    "reviewCount": "[COUNT]"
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
          "name": "[SERVICE_NAME]",
          "description": "[SERVICE_DESCRIPTION]"
        }
      }
    ]
  },
  "sameAs": [
    "[FACEBOOK_URL]",
    "[INSTAGRAM_URL]",
    "[GOOGLE_BUSINESS_URL]"
  ]
}
```

**2. Service Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "[SERVICE_TYPE]",
  "name": "[SERVICE_NAME]",
  "description": "[FULL_DESCRIPTION]",
  "provider": {
    "@type": "MedicalBusiness",
    "name": "[BUSINESS_NAME]"
  },
  "areaServed": {
    "@type": "City",
    "name": "[CITY]"
  },
  "offers": {
    "@type": "Offer",
    "price": "[PRICE]",
    "priceCurrency": "USD",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "[PRICE]",
      "priceCurrency": "USD",
      "unitText": "[UNIT_TEXT]"
    }
  },
  "termsOfService": "[TERMS_URL]"
}
```

**3. FAQPage Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[QUESTION]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[ANSWER_TEXT]"
      }
    }
  ]
}
```

**4. Article/Blog Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[ARTICLE_TITLE]",
  "description": "[META_DESCRIPTION]",
  "image": "[FEATURED_IMAGE_URL]",
  "author": {
    "@type": "Person",
    "name": "[AUTHOR_NAME]",
    "jobTitle": "[AUTHOR_TITLE]",
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "[LICENSE_TYPE]"
      }
    ]
  },
  "publisher": {
    "@type": "Organization",
    "name": "[BUSINESS_NAME]",
    "logo": {
      "@type": "ImageObject",
      "url": "[LOGO_URL]"
    }
  },
  "datePublished": "[ISO_DATE]",
  "dateModified": "[ISO_DATE]"
}
```

**5. MedicalWebPage Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "[PAGE_TITLE]",
  "description": "[PAGE_DESCRIPTION]",
  "lastReviewed": "[ISO_DATE]",
  "specialty": "[MEDICAL_SPECIALTY]",
  "about": {
    "@type": "MedicalProcedure",
    "name": "[PROCEDURE_NAME]",
    "procedureType": "[PROCEDURE_TYPE]"
  }
}
```

---

## AI Visibility Scoring System

### Scoring Methodology

**Grade each element 0-10, target minimum 8.0 average:**

#### 1. Schema Completeness (0-10)
- **10:** All required schemas present, validated, no errors
- **8:** All required schemas present, minor warnings
- **6:** Some schemas present but missing key types
- **4:** Minimal schema (only LocalBusiness)
- **2:** Schema present but invalid/broken
- **0:** No structured data

**Required Schemas by Page Type:**
- Homepage: LocalBusiness + AggregateRating + Services catalog
- Service: Service + FAQPage + LocalBusiness reference
- Blog: Article + Author + FAQPage (if applicable)

#### 2. Content Completeness (0-10)
- **10:** All information complete, no truncation, no "learn more" required for basic facts
- **8:** Mostly complete, 1-2 minor truncations
- **6:** Mix of complete and truncated content
- **4:** Mostly teasers requiring clicks
- **2:** Almost all content truncated
- **0:** Everything is "click to learn more"

**Check for:**
- No ellipsis (...) in descriptions
- Service descriptions minimum 40-60 words
- Review testimonials shown in full
- All claims have supporting details

#### 3. FAQ Quality (0-10)
- **10:** 8+ questions, 50-100 word answers, schema markup on all
- **8:** 8+ questions, complete answers, missing some schema
- **6:** 4-7 questions with complete answers
- **4:** FAQ exists but answers incomplete
- **2:** 1-3 questions or very short answers
- **0:** No FAQ section

**FAQ Requirements:**
- Minimum 8 questions
- 50-100 words per answer
- Schema markup (FAQPage)
- Target "how, what, when, where, why, who" questions

#### 4. Credential Specificity (0-10)
- **10:** Names, licenses + numbers, certifications, years, procedures performed
- **8:** Names, licenses, certifications, years
- **6:** Names and general credentials (RN, MD)
- **4:** Job titles only (no names)
- **2:** Generic "experienced team" language
- **0:** No provider information

**Required Elements:**
- Provider full names
- License types + states (+ numbers if public)
- Certifications (Allergan, board certifications)
- Years of experience (quantified)
- Procedures performed (quantified if possible)

#### 5. Pricing Transparency (0-10)
- **10:** Exact prices or clear ranges with breakdowns
- **8:** Clear ranges with some context
- **6:** General ranges without detail
- **4:** "Starting at $X" only
- **2:** "Affordable" or "competitive"
- **0:** No pricing information

**Best Practices:**
- Show unit pricing ($12/unit)
- Show typical total cost ($120-240)
- Provide breakdowns by area
- Compare to market rates (optional)

#### 6. Geographic Specificity (0-10)
- **10:** Neighborhoods listed (10+), service area defined, transportation details
- **8:** Neighborhoods listed (5-10), clear service area
- **6:** City + 2-4 neighborhoods
- **4:** City only
- **2:** State only
- **0:** No location information

**Geographic Hierarchy:**
- Primary neighborhood
- Adjacent neighborhoods (5-10)
- Broader service area (10-15 neighborhoods)
- Suburbs (if applicable)
- Transportation/parking details

#### 7. Question Coverage (0-10)
- **10:** Top 10+ user questions answered completely
- **8:** Top 8-10 questions answered
- **6:** 5-7 questions answered
- **4:** 3-4 questions answered
- **2:** 1-2 questions answered
- **0:** No question-answer structure

**Top Questions for Most Services:**
- How much does it cost?
- How long does it last?
- Does it hurt?
- What are side effects?
- Who should/shouldn't get it?
- When will I see results?
- How long does treatment take?
- How do I prepare?
- What's the difference vs [alternative]?
- Do you accept insurance?

#### 8. Citability (0-10)
- **10:** Every claim has specific, verifiable facts AI can quote
- **8:** Most claims specific, 1-2 generic statements
- **6:** Mix of specific and generic (50/50)
- **4:** Mostly generic with some specifics
- **2:** Almost all marketing fluff
- **0:** No citable facts

**Citable Fact Examples:**
- ✅ "Results appear within 3-7 days"
- ✅ "Licensed nurse injectors with Allergan certification"
- ✅ "$12 per unit"
- ❌ "Fast results"
- ❌ "Expert team"
- ❌ "Affordable"

---

### Overall AI Visibility Score

**Formula:**
```
Total Score = (Schema + Completeness + FAQ + Credentials + 
               Pricing + Geographic + Questions + Citability) / 8
```

**Rating Scale:**
- **9.0-10.0:** EXCELLENT - AI systems will cite with high confidence
- **8.0-8.9:** VERY GOOD - Strong AI visibility, minor improvements possible
- **7.0-7.9:** GOOD - AI visible but missing some optimization
- **6.0-6.9:** MODERATE - Some AI visibility, needs improvement
- **5.0-5.9:** FAIR - Limited AI visibility
- **Below 5.0:** POOR - AI systems will skip this content

**Target:** Minimum 8.0 before publishing

---

## Healthcare Compliance Guidelines

### HIPAA Compliance
**Rules:**
- ❌ NEVER include patient-identifying information (names, photos, case details)
- ✅ Use generic examples: "A patient in their 40s with..."
- ✅ Testimonials must be compliant (written permission, no PHI)
- ✅ Before/after photos require specific consent forms

### Medical Accuracy
**Requirements:**
- ✅ Cite FDA approvals where applicable
- ✅ Include contraindications and side effects
- ✅ State licensed provider types performing procedures
- ✅ Include "results may vary" disclaimers
- ✅ Don't guarantee outcomes
- ❌ Don't make disease cure claims for cosmetic procedures

### Healthcare-Specific Language

**Medical Spa (Essence MedSpa):**
- Focus: Aesthetic treatments, wellness, cosmetic enhancements
- Key services: Botox, dermal fillers, facials, chemical peels, body treatments, massage
- Compliance: Cosmetic procedure disclaimers, no medical treatment claims
- Credentials: Licensed RNs for injectables, licensed aestheticians for facials, LMTs for massage, MD medical director oversight

**Workers' Compensation Medical (Rand Medical Center):**
- Focus: Occupational injuries, work-related treatment, disability evaluation
- Key services: Injury assessment, physical therapy, IME, FCE, work conditioning
- Compliance: Workers' comp regulations, insurance language, return-to-work protocols
- Credentials: Board-certified physicians, licensed physical therapists, occupational therapists

**Home Healthcare (Healing Hands):**
- Focus: In-home medical services, skilled nursing, Medicare-certified care
- Key services: Skilled nursing visits, physical/occupational therapy at home, personal care, chronic disease management
- Compliance: Medicare/Medicaid regulations, HIPAA strict adherence, care plan documentation
- Credentials: State nursing licenses, Medicare certification numbers, therapist licenses

---

## Integration with Existing Skills

### With `seo-optimized-content` Skill
**Combined Workflow:**
1. AI visibility structure (schema, FAQ, complete content)
2. Traditional SEO keywords naturally integrated
3. Meta descriptions optimized for both AI snippets and organic search
4. FAQ sections satisfy both AI systems and Google Featured Snippets

**Synergies:**
- FAQ sections rank for traditional search AND AI citations
- Structured data helps both AI parsing and rich snippets
- Geographic specificity captures local SEO + AI location queries

### With `service-page-generator` Skill
**Auto-Apply AI Optimization:**
- Every generated service page includes:
  - Complete service description (no truncation)
  - FAQ section with 8-12 questions
  - Pricing transparency
  - Provider credentials
  - Schema markup (Service + FAQPage)

### With `medspa-astro-builder` Skill
**Technical Integration:**
- TypeScript utilities for schema generation
- Astro components with built-in schema props
- Content collection validation (ensure minimum word counts)
- Auto-generate FAQ components with schema

**Example Component:**
```typescript
// ServicePage.astro
import { generateServiceSchema } from '@/utils/schema-generator'

const schema = generateServiceSchema({
  serviceName: 'Botox Injections',
  price: '12',
  priceUnit: 'per unit',
  // ... other props
})
```

### With `wordpress-theme-builder` Skill
**WordPress Integration:**
- Custom Gutenberg blocks for FAQ (with schema)
- ACF fields for service data → auto-generate schema
- Schema generator in theme functions
- Template parts include structured data

---

## Output Formats

### When Creating New Content

**Standard Output Includes:**

1. **Content Draft**
   - Format: Markdown or HTML (based on use case)
   - Structure: Complete page following appropriate template
   - Length: 1,500-3,000 words for service pages

2. **Schema Markup**
   - Format: JSON-LD
   - Ready to paste in `<head>` section
   - Validated against Schema.org specs

3. **AI Visibility Score**
   - Breakdown by 8 categories
   - Overall score (0-10.0)
   - Rating (EXCELLENT, GOOD, etc.)

4. **Improvement Recommendations** (if score < 8.0)
   - Specific gaps identified
   - Exact fixes to implement
   - Priority ranking

5. **Meta Tags**
   - Title tag (optimized for both SEO and AI)
   - Meta description (150-160 chars)
   - Canonical URL

**Example Output:**
```
=== CONTENT DRAFT ===
[Full page content in markdown/HTML]

=== SCHEMA MARKUP ===
<script type="application/ld+json">
{schema JSON here}
</script>

=== AI VISIBILITY SCORE ===
Schema Completeness: 10/10
Content Completeness: 9/10
FAQ Quality: 10/10
Credential Specificity: 9/10
Pricing Transparency: 8/10
Geographic Specificity: 9/10
Question Coverage: 10/10
Citability: 9/10

OVERALL SCORE: 9.25/10 - EXCELLENT

=== META TAGS ===
<title>Botox Injections Chicago | $12/Unit | Licensed RNs | Essence MedSpa</title>
<meta name="description" content="...">
<link rel="canonical" href="...">
```

---

### When Auditing Existing Content

**Audit Output Includes:**

1. **Current AI Visibility Score**
   - Breakdown by 8 categories
   - Overall score
   - Compared to minimum threshold (8.0)

2. **Specific Gaps Identified**
   - What's missing or incomplete
   - Where to find it (which section)
   - Why it matters for AI visibility

3. **Exact Fixes with Code**
   - Priority ranking (Critical → Nice-to-have)
   - Specific code to add/change
   - Where to place it

4. **Expected Impact**
   - Projected score increase
   - Which AI systems benefit most
   - Timeline for results (crawl → index → visibility)

**Example Audit Output:**
```
=== CURRENT AI VISIBILITY SCORE ===
Schema Completeness: 2/10 - CRITICAL GAP
Content Completeness: 6/10 - Needs improvement
FAQ Quality: 0/10 - CRITICAL GAP
Credential Specificity: 4/10 - Needs improvement
Pricing Transparency: 7/10 - Good
Geographic Specificity: 5/10 - Needs improvement
Question Coverage: 3/10 - CRITICAL GAP
Citability: 5/10 - Needs improvement

OVERALL SCORE: 4.0/10 - POOR
Minimum threshold: 8.0/10

=== PRIORITY FIXES ===

RANK 1 - CRITICAL: Add Schema Markup
Impact: +6 points (4.0 → 6.5)
Location: <head> section
Code: [exact schema JSON]

RANK 2 - CRITICAL: Add FAQ Section
Impact: +1.25 points (6.5 → 7.75)
Location: After "What to Expect" section
Code: [FAQ HTML with schema]

RANK 3 - HIGH: Expand Service Descriptions
Impact: +0.5 points (7.75 → 8.25)
Location: Service cards on homepage
Code: [example expanded description]

Total Impact: 4.0 → 8.25 (meets minimum threshold)
```

---

## Command Reference (Claude Code)

When this skill is used in Claude Code, support these command patterns:

### Create Commands
```bash
# Create new service page with AI optimization
@ai-search-visibility create service-page "Botox" --business="Essence MedSpa"

# Create homepage with AI optimization
@ai-search-visibility create homepage --business="Rand Medical Center"

# Create blog article with AI optimization
@ai-search-visibility create blog "How Long Does Botox Last" --business="Essence MedSpa"
```

### Audit Commands
```bash
# Audit existing URL
@ai-search-visibility audit https://essence-medspa.com/services/botox/

# Audit local file
@ai-search-visibility audit /path/to/file.html

# Batch audit entire directory
@ai-search-visibility batch-audit /site/content/services/
```

### Schema Commands
```bash
# Generate schema only for existing content
@ai-search-visibility schema service --name="Botox" --price="12" --business="Essence MedSpa"

# Generate FAQ schema from questions list
@ai-search-visibility schema faq --input=questions.json

# Validate existing schema
@ai-search-visibility validate-schema /path/to/page.html
```

### FAQ Commands
```bash
# Generate FAQ section for topic
@ai-search-visibility faq "Botox" --count=10

# Generate FAQ for specific questions
@ai-search-visibility faq --questions="How much does it cost?,How long does it last?"
```

---

## Validation & Testing

### Pre-Publishing Checklist

Run these checks before publishing ANY content:

**1. Schema Validation**
- [ ] Test at https://search.google.com/test/rich-results
- [ ] Test at https://validator.schema.org
- [ ] Confirm no errors, only warnings acceptable
- [ ] Verify "Eligible for rich results" message

**2. Content Completeness**
- [ ] No truncated content (no ellipsis "...")
- [ ] All service descriptions 40+ words
- [ ] FAQ answers 50-100 words each
- [ ] No "click to learn more" for basic facts

**3. FAQ Requirements**
- [ ] Minimum 8 questions present
- [ ] Schema markup on each Q&A
- [ ] Questions target common user queries
- [ ] Answers are complete and specific

**4. Specificity Check**
- [ ] Provider names and credentials listed
- [ ] Exact prices or clear ranges
- [ ] Treatment times quantified
- [ ] Results timelines specified
- [ ] Geographic neighborhoods listed (10+)

**5. Entity Consistency**
- [ ] Business name identical across page
- [ ] Address matches Google Business Profile
- [ ] Phone number standardized
- [ ] NAP matches in schema and visible text

**6. Healthcare Compliance**
- [ ] Medical accuracy verified
- [ ] Contraindications mentioned where applicable
- [ ] "Results may vary" included
- [ ] Licensed provider types specified
- [ ] No patient-identifying information (HIPAA)
- [ ] FDA approvals cited where applicable

**7. Technical SEO**
- [ ] Meta description 150-160 characters
- [ ] Title tag includes location + service
- [ ] Canonical URL set correctly
- [ ] Mobile-responsive design
- [ ] Images have alt text

**8. AI Visibility Score**
- [ ] Overall score ≥ 8.0/10
- [ ] No category below 7.0
- [ ] Critical gaps (schema, FAQ) addressed

---

### Testing AI Retrieval

**After Publishing (Wait 1-4 Weeks for Indexing):**

**Test in ChatGPT Search:**
- Query: "[service] in [neighborhood] [city]"
- Query: "best [service] near [zip code]"
- Query: "how much does [service] cost in [city]"
- **Success:** Your site cited in response

**Test in Perplexity:**
- Query: "where to get [service] in [city]"
- Query: "[service] providers [neighborhood]"
- Query: "compare [service] options [city]"
- **Success:** Your site appears in sources with specific facts cited

**Test in Bing Copilot:**
- Query: "[service] near me" (set location to your city)
- Query: "[business name] reviews"
- Query: "[business name] pricing"
- **Success:** Copilot provides accurate info from your site

**Test in Google AI Overviews:**
- Query: "how does [service] work"
- Query: "is [service] safe"
- Query: "[service] side effects"
- **Success:** Your FAQ content appears in AI Overview

---

## Examples & Case Studies

### Example 1: Service Page - Complete AI Optimization

**Input:** "Create a Botox service page for Essence MedSpa"

**Output Summary:**
- **Content:** 2,400-word page with complete information
- **Structure:** 10 sections including FAQ (12 questions)
- **Schema:** Service + FAQPage + LocalBusiness reference
- **AI Visibility Score:** 9.4/10 (EXCELLENT)

**Breakdown:**
- Schema Completeness: 10/10 ✅
- Content Completeness: 10/10 ✅
- FAQ Quality: 10/10 ✅
- Credential Specificity: 9/10 ✅
- Pricing Transparency: 9/10 ✅
- Geographic Specificity: 9/10 ✅
- Question Coverage: 10/10 ✅
- Citability: 8/10 ✅

**Key Features:**
- Pricing table with breakdowns
- 3 provider credential sections
- 15 neighborhoods listed
- 12 FAQ questions with schema
- Complete treatment timeline
- Before/during/after details

---

### Example 2: Homepage Audit - Transformation

**Input:** "Audit https://essence-medspa.com/ for AI visibility"

**Before:**
- AI Visibility Score: 4.2/10 (POOR)
- Missing: Schema, FAQ, complete descriptions
- Service descriptions truncated at 30 words
- No provider credentials
- Generic pricing language

**After Implementing Fixes:**
- AI Visibility Score: 8.7/10 (VERY GOOD)
- Added: Complete schema, 10 FAQ questions, expanded descriptions
- Service descriptions now 50-60 words
- Provider credentials with licenses
- Specific pricing ($12/unit)

**Impact:**
- Schema: 0/10 → 10/10 (+10)
- FAQ: 0/10 → 10/10 (+10)
- Completeness: 3/10 → 9/10 (+6)
- Credentials: 0/10 → 9/10 (+9)
- Pricing: 4/10 → 8/10 (+4)

**Timeline:**
- Implementation: 6 hours
- Google re-crawl: 3 days
- AI system indexing: 2 weeks
- Visibility increase: 65% more citations in AI responses (tested at 4 weeks)

---

### Example 3: Blog Article with AI Optimization

**Input:** "Write blog article: How long does Botox last?"

**Output Summary:**
- **Title:** "How Long Does Botox Last? Complete Timeline, Factors & Tips to Extend Results"
- **Length:** 2,100 words
- **Structure:** Question-based H2s, FAQ section, expert quotes
- **Schema:** Article + Author + FAQPage
- **AI Visibility Score:** 8.9/10 (VERY GOOD)

**Content Sections:**
1. Introduction with direct answer (first sentence)
2. "How Long Does Botox Typically Last?" (average timeline)
3. "What Factors Affect How Long Botox Lasts?" (7 factors)
4. "Timeline: What to Expect After Botox" (day-by-day)
5. "How to Make Botox Last Longer" (8 tips)
6. "When Should You Get Your Next Botox Treatment?"
7. FAQ (8 questions)
8. Expert insights from providers
9. Related services
10. CTA to schedule

**AI Optimization Elements:**
- First sentence answers title question directly
- All H2s are questions
- 8 FAQ questions with schema
- Expert quotes with provider credentials
- Specific timelines (3-4 months, 3-7 days onset)
- Table comparing treatment areas and duration

---

## Updates & Maintenance

**This skill should be updated when:**

1. **AI Search Algorithm Changes**
   - Monitor: ChatGPT Search updates, Perplexity features, Google AI Overviews changes
   - Update: Schema priorities, content structure recommendations
   - Frequency: Quarterly review

2. **Schema.org Updates**
   - Monitor: New schema types, deprecated properties
   - Update: Schema templates in `/schemas/`
   - Frequency: Semi-annual review

3. **Healthcare Regulations**
   - Monitor: FDA guidance, state medical board updates, HIPAA changes
   - Update: Compliance guidelines, disclaimer language
   - Frequency: Annual review + as needed

4. **AI Citation Pattern Changes**
   - Monitor: Which content types get cited most
   - Update: Templates, scoring weights
   - Frequency: Quarterly analysis

5. **Client Feedback**
   - Monitor: AI visibility results from implemented pages
   - Update: Templates based on what performs best
   - Frequency: Ongoing

---

## Version History

**v1.0.0 (January 2025)**
- Initial release
- 8-pillar framework established
- Templates for service pages, homepage, blog articles
- Schema library for healthcare businesses
- Scoring system (8 categories, 0-10 scale)
- Healthcare compliance guidelines
- Integration with existing skills

**Planned Updates:**
- v1.1.0: Video content optimization for AI
- v1.2.0: Voice search optimization
- v1.3.0: Multilingual AI visibility (Spanish support)
- v2.0.0: Dynamic schema generation based on content type detection

---

## Credits & Attribution

**Created by:** Islam  
**Industry:** Healthcare Website Development  
**Business Portfolio:**
- Essence MedSpa (Medical Aesthetics)
- Rand Medical Center (Workers' Compensation)
- Healing Hands Home Care (Medicare Home Healthcare)

**Built on Research:**
- ChatGPT Search citation patterns (2024-2025)
- Perplexity source selection analysis
- Google AI Overviews FAQ preference studies
- Bing Copilot structured data requirements
- Schema.org Medical schema specifications

**Inspired by:**
- AI-first content strategies from healthcare marketing leaders
- Semantic web principles (Tim Berners-Lee)
- Google E-E-A-T guidelines applied to AI systems
- Local SEO best practices adapted for AI

---

## License & Usage

**License:** Private use for Islam's healthcare website portfolio  
**Sharing:** May be shared with collaborators working on Essence MedSpa, Rand Medical Center, or Healing Hands projects  
**Modification:** Freely modify for specific business needs  
**Attribution:** Credit appreciated if shared publicly

---

## Quick Start Guide

### For New Content Creation:

1. **Identify page type:** Service, homepage, blog, location
2. **Load appropriate template** from `/templates/`
3. **Gather required data:**
   - Business info (name, address, phone, hours)
   - Service details (pricing, duration, providers)
   - Provider credentials
   - Reviews/ratings
4. **Generate content** following template structure
5. **Add schema markup** using templates from `/schemas/`
6. **Run AI Visibility Score** (target ≥8.0)
7. **Validate schema** at search.google.com/test/rich-results
8. **Publish and test** in AI search systems after 2-4 weeks

### For Auditing Existing Content:

1. **Run scoring assessment** across 8 categories
2. **Identify critical gaps** (score <5.0)
3. **Prioritize fixes:**
   - RANK 1: Schema markup (if missing)
   - RANK 2: FAQ section (if missing)
   - RANK 3: Content expansion (if truncated)
4. **Implement fixes** with exact code provided
5. **Re-score** to confirm ≥8.0
6. **Monitor AI visibility** after 2-4 weeks

---

## Support & Questions

**For questions about this skill:**
- Review examples in `/examples/`
- Check templates in `/templates/`
- Refer to schema library in `/schemas/`
- Consult integration guides for existing skills

**Common Issues:**
- **Schema validation errors:** Check JSON syntax, ensure all required properties present
- **Low FAQ score:** Add minimum 8 questions with 50+ word answers
- **Truncated content:** Expand to 40-60 words minimum, remove ellipsis
- **Generic credentials:** Add specific names, licenses, years, certifications

---

**End of SKILL.md**
