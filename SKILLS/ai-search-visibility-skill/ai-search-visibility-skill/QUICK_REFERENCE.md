# AI Search Visibility - Quick Reference Guide

## The 8-Second Checklist

Before publishing ANY web content, verify:

1. ✅ **Schema added** (LocalBusiness + Service/FAQ)
2. ✅ **No truncation** (all descriptions 40+ words)
3. ✅ **FAQ present** (minimum 8 questions)
4. ✅ **Credentials listed** (names, licenses, years)
5. ✅ **Prices shown** (exact or clear ranges)
6. ✅ **Locations named** (10+ neighborhoods)
7. ✅ **Questions answered** (H2s as questions)
8. ✅ **Score ≥8.0** (run scoring assessment)

---

## The Core Difference

| Traditional SEO | AI Search Visibility |
|-----------------|---------------------|
| Get the click | Get cited without the click |
| Keywords matter | Meaning matters |
| 300-word posts rank | Incomplete content ignored |
| Backlinks = votes | Facts + credentials = trust |
| Optimize for crawlers | Optimize for LLMs reading like humans |

---

## The 3 Laws of AI Citability

### Law 1: Completeness
**No truncation. No "click to learn more" for basic facts.**

❌ BAD: "We offer Botox treatments... [Learn more]"  
✅ GOOD: "Botox at [Business] is performed by licensed nurse injectors, priced at $12/unit, takes 10-15 minutes, results appear in 3-7 days and last 3-4 months."

### Law 2: Structured Data
**AI parses schema BEFORE attempting text extraction.**

❌ BAD: No schema markup  
✅ GOOD: LocalBusiness + Service + FAQPage schemas validated

### Law 3: Specificity
**AI cites facts, not marketing fluff.**

❌ BAD: "Experienced team," "Best prices," "Amazing results"  
✅ GOOD: "12 years experience," "$12/unit," "3-4 month duration"

---

## Priority Ranking for Fixes

When auditing existing content, fix in this order:

**RANK 1 - CRITICAL (Do First):**
- Add schema markup if missing
- Add FAQ section if missing
- Expand truncated descriptions

**RANK 2 - HIGH (Do Next):**
- Add provider credentials
- Add pricing transparency
- Standardize entity names (NAP)

**RANK 3 - MEDIUM (Nice to Have):**
- Expand geographic specificity
- Add more FAQ questions (if only 8, go to 12)
- Complete review testimonials

---

## Schema Markup Essentials

### Required Schemas by Page Type

**Homepage:**
```json
LocalBusiness + aggregateRating + hasOfferCatalog + FAQPage
```

**Service Page:**
```json
Service + FAQPage + LocalBusiness reference
```

**Blog Article:**
```json
Article + Author credentials + FAQPage (if FAQs)
```

### Validation
Always test at: **https://search.google.com/test/rich-results**

---

## FAQ Requirements

**Minimum Standards:**
- **8 questions** (12 is better)
- **50-100 words** per answer
- **Schema markup** on each Q&A
- **Question-based H3** headers

**Top Questions to Answer:**

**Service-Specific:**
1. How much does [service] cost?
2. How long does [service] last?
3. Does [service] hurt?
4. What are side effects?
5. Who should/shouldn't get [service]?
6. When will I see results?
7. How long does treatment take?
8. What's the difference vs [alternative]?

**Business-General:**
1. What are your hours?
2. Where are you located?
3. Do you accept insurance?
4. How do I book?
5. What's your cancellation policy?
6. Do you offer financing?
7. What areas do you serve?
8. What should I bring to first appointment?

---

## Content Length Requirements

### Minimum Word Counts (Complete, Not Truncated)

- **Service card descriptions:** 40-60 words
- **FAQ answers:** 50-100 words
- **Service page sections:** 150-300 words
- **Blog articles:** 1,500-2,500 words
- **Review testimonials:** 40-80 words (full, not truncated)

**Golden Rule:** If you see "..." or ellipsis, AI will skip it.

---

## Specificity Checklist

Replace generic claims with specific facts:

| Generic (AI Ignores) | Specific (AI Cites) |
|---------------------|---------------------|
| "Experienced team" | "12 years experience, 8,000+ procedures" |
| "Best in Chicago" | "Rated 4.9/5 by 271 patients" |
| "Affordable prices" | "$12/unit (market avg $15-18)" |
| "Fast results" | "Results in 3-7 days" |
| "Long-lasting" | "Lasts 3-4 months" |
| "Expert care" | "Licensed RN, Allergan-certified" |
| "State-of-the-art" | "Private rooms with complimentary sauna" |

---

## Entity Consistency Rules

**Use IDENTICAL formatting everywhere:**

✅ **Correct:**
- Business: "Essence MedSpa" (everywhere)
- Address: "6413 N Kinzua Ave, Chicago, IL 60646" (everywhere)
- Phone: "(773) 763-1212" display / "+17737631212" in schema

❌ **Incorrect:**
- "Essence MedSpa" on homepage
- "Essence Med Spa" in footer
- "Essence Medical Spa" in schema
- Different address formats on different pages

**Why:** AI systems see these as potentially different entities → confidence decreases

---

## Geographic Specificity

**Don't just say "Chicago"—name neighborhoods:**

❌ **Generic:** "Serving Chicago and surrounding areas"

✅ **Specific:** "Serving Edgebrook, Sauganash, Lincoln Square, North Park, Albany Park, Forest Glen, Jefferson Park, Ravenswood, Peterson Park, West Ridge"

**Include:**
- Primary neighborhood (Edgebrook)
- Adjacent neighborhoods (5-10)
- Broader service area (10-15 neighborhoods)
- Nearby suburbs (if applicable)
- Transportation details (highway access, parking, transit)

---

## Provider Credentials Format

**Template:**
```
[Full Name], [Credentials]
[Title/Role]
- Licensed [Profession] ([State], License #[if public])
- [Certification Body] certified in [Specialty]
- [X] years experience in [Field]
- Over [X,XXX] [procedures] performed
- [Additional training/memberships]
```

**Example:**
```
Sarah Johnson, RN BSN
Lead Nurse Injector
- Licensed Registered Nurse (Illinois, License #041234567)
- Allergan Medical Institute certified in Botox & Juvéderm
- 12 years experience in aesthetic injectables
- Over 8,000 Botox treatments performed
- Member, American Society of Plastic Surgical Nurses
```

---

## Pricing Display Best Practices

**Transparency Levels (Best to Worst):**

1. ⭐⭐⭐ **Exact pricing:** "$12 per unit"
2. ⭐⭐⭐ **Clear ranges:** "$12-14/unit depending on area"
3. ⭐⭐ **Context:** "Market: $10-20, Ours: $12"
4. ⭐ **Starting at:** "Starting at $120"
5. ❌ **Vague:** "Affordable pricing"

**Best Format:**
```
Price: $12 per unit
Typical treatment: 20-40 units
Total cost range: $240-$480
```

---

## AI Visibility Scoring

**Score each element 0-10:**

1. Schema Completeness
2. Content Completeness
3. FAQ Quality
4. Credential Specificity
5. Pricing Transparency
6. Geographic Specificity
7. Question Coverage
8. Citability

**Average = Overall Score**

**Rating Scale:**
- 9.0-10.0: EXCELLENT ⭐⭐⭐
- 8.0-8.9: VERY GOOD ⭐⭐
- 7.0-7.9: GOOD ⭐
- 6.0-6.9: MODERATE
- Below 6.0: POOR ❌

**Target:** Minimum 8.0 before publishing

---

## Testing AI Retrieval

**After publishing (wait 1-4 weeks):**

**ChatGPT Search:**
- "best [service] in [neighborhood]"
- "how much does [service] cost in [city]"

**Perplexity:**
- "where to get [service] in [city]"
- "compare [service] providers [city]"

**Google AI Overviews:**
- "how does [service] work"
- "[service] side effects"

**Success = Your site cited in AI response**

---

## Common Mistakes That Kill AI Visibility

### ❌ Fatal Errors

1. **No structured data** → AI can't parse
2. **Truncated content** → AI skips as unreliable
3. **Generic claims** → AI ignores marketing fluff
4. **No FAQ section** → Miss 70% of AI citations
5. **Inconsistent entity** → AI loses confidence
6. **No credentials** → AI prioritizes licensed competitors

### ✅ Quick Wins

1. **Add schema** → +2-3 points instantly
2. **Add FAQ** → +1.5-2 points
3. **Expand descriptions** → +0.5-1 point
4. **Add credentials** → +0.5-1 point
5. **Show pricing** → +0.5 point

---

## Healthcare Compliance Reminders

**HIPAA:**
- ❌ No patient-identifying information
- ✅ Generic examples only

**Medical Accuracy:**
- ✅ Cite FDA approvals
- ✅ List contraindications
- ✅ Include "results may vary"
- ❌ Don't guarantee outcomes

**Credentials:**
- ✅ State license types
- ✅ List certifications
- ✅ Mention medical director
- ❌ Don't claim to diagnose/treat diseases (for cosmetic procedures)

---

## Meta Tags Template

**Title Tag (60 characters max):**
```
[Service] [City] | [Price/Differentiator] | [Business Name]
```

Example:
```
Botox Chicago | $12/Unit Licensed RNs | Essence MedSpa
```

**Meta Description (150-160 characters):**
```
[Service] at [Business] in [Neighborhood], [City]. [Provider type], [price], [time], results in [timeline]. Call [phone].
```

Example:
```
Botox at Essence MedSpa in Edgebrook, Chicago. Licensed nurse injectors, $12-14/unit, 10-15 min treatment, results in 3-7 days. Call (773) 763-1212.
```

---

## Implementation Timeline

**For New Content:**
1. Write content following templates (2-4 hours)
2. Generate schema markup (30 min)
3. Validate schema (10 min)
4. Check AI visibility score (10 min)
5. Fix gaps if score <8.0 (1-2 hours)
6. Publish

**For Auditing Existing Page:**
1. Run AI visibility scoring (10 min)
2. Identify critical gaps (10 min)
3. Prioritize fixes (5 min)
4. Implement (2-6 hours depending on gaps)
5. Re-validate (10 min)
6. Update page

**Total time for comprehensive optimization:**
- New page: 4-8 hours
- Audit + fix existing: 3-7 hours

---

## Resource Links

**Schema Validation:**
- https://search.google.com/test/rich-results
- https://validator.schema.org

**Schema Documentation:**
- https://schema.org/LocalBusiness
- https://schema.org/MedicalBusiness
- https://schema.org/FAQPage

**Testing Tools:**
- ChatGPT Search (chatgpt.com)
- Perplexity (perplexity.ai)
- Google AI Overviews (google.com)
- Bing Copilot (bing.com/chat)

---

## Key Takeaways

### The 3 Things That Matter Most:

1. **Schema Markup** (10/10 importance)
   - AI parses this FIRST
   - Without it, you're invisible

2. **FAQ Sections** (9/10 importance)
   - Preferred format for AI answers
   - 70-90% increase in citations

3. **Complete Content** (9/10 importance)
   - No truncation = citable
   - Truncation = skipped

### The 3 Things to Never Do:

1. ❌ Publish without schema markup
2. ❌ Use "..." or truncate descriptions
3. ❌ Make generic claims without specifics

### The 1 Most Important Metric:

**AI Visibility Score ≥ 8.0/10**

If your score is below 8.0, you're not AI-visible. Fix it before publishing.

---

**Quick Reference Version:** 1.0  
**Last Updated:** January 2025  
**Print this page for easy reference during content creation**
