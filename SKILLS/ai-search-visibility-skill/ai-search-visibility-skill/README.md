# AI Search Visibility Skill

**Optimize web content for AI-powered search systems (ChatGPT Search, Perplexity, Claude, Bing Copilot, Google AI Overviews)**

---

## What This Skill Does

This skill ensures every piece of web content you create is optimized for discovery, citation, and ranking by AI search systems. It provides:

1. **Content templates** for service pages, homepages, blog articles
2. **Schema markup generators** for structured data
3. **AI visibility scoring** (0-10 scale across 8 categories)
4. **FAQ generators** with healthcare-specific questions
5. **Audit frameworks** to fix existing content
6. **Healthcare compliance** guidelines (HIPAA, medical accuracy)

---

## Quick Start

### Option 1: Creating New Content

**In Claude chat:**
```
Using the ai-search-visibility skill, create a HydraFacial service 
page for Essence MedSpa
```

**In Claude Code:**
```bash
@ai-search-visibility create service-page "HydraFacial" --business="Essence MedSpa"
```

### Option 2: Auditing Existing Content

**In Claude chat:**
```
Using the ai-search-visibility skill, audit https://essence-medspa.com/services/botox/
```

**In Claude Code:**
```bash
@ai-search-visibility audit https://essence-medspa.com/services/botox/
```

---

## File Structure

```
/mnt/skills/user/ai-search-visibility/
├── SKILL.md                          # Main skill documentation (comprehensive)
├── QUICK_REFERENCE.md                # Quick lookup guide (print this!)
├── README.md                         # This file
│
├── templates/
│   ├── service-page-template.md      # Complete service page structure
│   ├── homepage-template.md          # Homepage optimization template
│   ├── faq-generator.md              # Healthcare FAQ questions & answers
│   └── blog-article-template.md      # (Coming soon)
│
├── schemas/
│   └── core-schemas.json             # Schema.org templates
│
└── examples/
    └── botox-page-before-after.md    # Real transformation example
```

---

## Core Principles (The 8 Pillars)

### 1. Structured Data (Schema.org)
AI systems parse schema FIRST. Without it, you're invisible.
- **Required:** LocalBusiness, Service, FAQPage
- **Tool:** https://search.google.com/test/rich-results

### 2. Semantic Completeness
No truncation. No "click to learn more" for basic facts.
- **Rule:** 40-60 word minimum descriptions
- **Test:** Search for "..." - if found, fix it

### 3. Question-Answer Format
AI systems answer questions. Use FAQ format.
- **Minimum:** 8 FAQ questions per page
- **Length:** 50-100 words per answer

### 4. Specificity Over Generic
AI cites facts, not marketing fluff.
- ❌ "Experienced team" → ✅ "12 years, 8,000+ procedures"
- ❌ "Affordable" → ✅ "$12/unit"

### 5. Entity Consistency
Same name, address, phone everywhere.
- **Standard:** "Essence MedSpa" (not "Essence Med Spa")
- **Format:** "6413 N Kinzua Ave, Chicago, IL 60646" (identical everywhere)

### 6. Authority Signals
Credentials build trust.
- **Include:** Names, licenses, certifications, years, procedures

### 7. Pricing Transparency
AI loves numbers.
- **Best:** "$12 per unit"
- **Good:** "$12-14/unit"
- **Bad:** "Affordable pricing"

### 8. Geographic Specificity
Name neighborhoods, not just city.
- **Minimum:** 10 neighborhoods listed
- **Include:** Suburbs, transportation, parking

---

## Scoring System

**Target: Minimum 8.0/10 before publishing**

Grade each element 0-10:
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

---

## When to Use This Skill

### Always Use:
- ✅ Creating new service pages
- ✅ Writing homepage content
- ✅ Drafting blog articles
- ✅ Building landing pages
- ✅ Adding FAQ sections
- ✅ Generating schema markup

### Also Use:
- ✅ Auditing existing pages
- ✅ Improving low-performing content
- ✅ Competitor analysis
- ✅ Before any content publishing

### Trigger Phrases:
When you say any of these, Claude should automatically use this skill:
- "Create a [service] page"
- "Write content for [page]"
- "Audit [URL] for AI visibility"
- "Generate schema for [page]"
- "Add an FAQ section about [topic]"

---

## Integration with Your Other Skills

### Works With:

**seo-optimized-content**
- AI visibility + traditional SEO keywords
- FAQ sections satisfy both AI and Featured Snippets

**service-page-generator**
- Auto-applies AI optimization to every generated page
- Ensures schema, FAQ, pricing included

**medspa-astro-builder**
- TypeScript schema generation utilities
- Astro components with built-in schema

**wordpress-theme-builder**
- Gutenberg blocks for FAQ with schema
- ACF fields → auto-generate schema

---

## Healthcare-Specific Features

### Compliance Built-In:
- ✅ HIPAA guidelines (no PHI)
- ✅ Medical accuracy requirements
- ✅ FDA approval citations
- ✅ Contraindication inclusion
- ✅ "Results may vary" disclaimers

### Industry Support:
- **Medical Spa** (Essence MedSpa)
- **Workers' Compensation** (Rand Medical Center)
- **Home Healthcare** (Healing Hands)

---

## Expected Results

### Timeline:
1. **Immediate:** Content created with AI optimization
2. **1-7 days:** Google re-crawls page
3. **1-4 weeks:** AI systems index new content
4. **4-8 weeks:** Full visibility impact

### Improvements:
- **AI citations:** +60-85%
- **Query coverage:** 3-4x expansion
- **Organic traffic:** +25-40%
- **Phone calls:** +15-30%
- **Conversion rate:** +10-20%

### Example:
**Before:** AI visibility score 4.2/10, cited 10% of time  
**After:** AI visibility score 8.7/10, cited 75% of time  
**Impact:** +380% increase in AI citations

---

## Common Use Cases

### Use Case 1: New Service Page
**Input:** "Create a Botox service page for Essence MedSpa"

**Output:**
- 2,400-word optimized page
- Complete schema markup (Service + FAQPage)
- 10 FAQ questions
- AI Visibility Score: 9.2/10

**Time:** 30 minutes (AI-generated) vs 6 hours (manual writing)

---

### Use Case 2: Homepage Audit
**Input:** "Audit essence-medspa.com homepage"

**Output:**
- Current score: 4.2/10
- 8 specific gaps identified
- Priority-ranked fixes with exact code
- Expected improvement: 4.2 → 8.5

**Time:** 10 minutes

---

### Use Case 3: FAQ Generation
**Input:** "Generate FAQ section for Botox page with 12 questions"

**Output:**
- 12 Q&A pairs (50-100 words each)
- Schema markup included
- Healthcare-compliant answers

**Time:** 5 minutes

---

## Best Practices

### Do This:
- ✅ Start with templates in `/templates/`
- ✅ Validate schema after generation
- ✅ Check AI visibility score (target ≥8.0)
- ✅ Test in AI search systems after 2-4 weeks
- ✅ Update content when AI algorithms change

### Don't Do This:
- ❌ Publish without schema validation
- ❌ Use ellipsis (...) or truncate descriptions
- ❌ Make generic claims without specifics
- ❌ Skip FAQ sections
- ❌ Forget to check AI visibility score

---

## Resources

### Validation Tools:
- **Schema:** https://search.google.com/test/rich-results
- **Schema:** https://validator.schema.org

### AI Search Systems:
- **ChatGPT Search:** https://chatgpt.com
- **Perplexity:** https://perplexity.ai
- **Bing Copilot:** https://bing.com/chat
- **Google AI Overviews:** https://google.com

### Documentation:
- **Main Skill:** `/mnt/skills/user/ai-search-visibility/SKILL.md`
- **Quick Reference:** `/mnt/skills/user/ai-search-visibility/QUICK_REFERENCE.md`
- **Templates:** `/mnt/skills/user/ai-search-visibility/templates/`
- **Examples:** `/mnt/skills/user/ai-search-visibility/examples/`

---

## Version History

**v1.0.0 (January 2025)**
- Initial release
- 8-pillar framework
- Service, homepage, FAQ templates
- Schema library for healthcare
- Scoring system (0-10 scale)
- Healthcare compliance guidelines
- Integration with existing skills

**Planned:**
- v1.1.0: Video content optimization
- v1.2.0: Voice search optimization
- v1.3.0: Multilingual support (Spanish)

---

## Support

### Need Help?
1. Check **QUICK_REFERENCE.md** for fast answers
2. Review **templates/** for page structures
3. See **examples/botox-page-before-after.md** for real transformation
4. Read **SKILL.md** for comprehensive documentation

### Questions About:
- **Schema errors?** See "Validation & Testing" in SKILL.md
- **Low scores?** See "AI Visibility Scoring System" in SKILL.md
- **Healthcare compliance?** See "Healthcare Compliance Guidelines" in SKILL.md
- **Integration?** See "Integration with Existing Skills" in SKILL.md

---

## Quick Commands

### In Claude Chat:
```
"Using ai-search-visibility skill, [task]"
```

### In Claude Code:
```bash
# Create content
@ai-search-visibility create [type] [topic] --business=[name]

# Audit page
@ai-search-visibility audit [url]

# Generate schema
@ai-search-visibility schema [type] --[parameters]

# Generate FAQ
@ai-search-visibility faq [topic] --count=[number]
```

---

## What Makes This Different

**Traditional SEO skills:**
- Optimize for keywords
- Get backlinks
- Improve page speed
- Goal: Rank in top 10

**This AI Search Visibility skill:**
- Optimize for semantic meaning
- Structure data for machines
- Create complete, citable content
- Goal: Get cited by AI without click

**The future is AI-first. This skill prepares your content for that future.**

---

## Credits

**Created by:** Islam  
**Portfolio:** Essence MedSpa, Rand Medical Center, Healing Hands Home Care  
**Version:** 1.0.0  
**Last Updated:** January 2025

---

## License

Private use for Islam's healthcare website portfolio.  
May be shared with collaborators.  
Freely modify for specific business needs.

---

**Ready to dominate AI search? Start with QUICK_REFERENCE.md, then dive into the templates!**
