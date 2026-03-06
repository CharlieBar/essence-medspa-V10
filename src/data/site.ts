export const bookingUrl =
  "https://www.vagaro.com/essencemedspaandwellnesscenter/book-now";
export const servicesUrl =
  "https://www.vagaro.com/essencemedspaandwellnesscenter/services";
export const productsUrl =
  "https://www.vagaro.com/essencemedspaandwellnesscenter/products";

export const company = {
  name: "Essence Medspa & Wellness Center",
  phone: "(773) 763-1212",
  phoneHref: "tel:+17737631212",
  phoneE164: "+17737631212",
  email: "keepcalm@essence-medspa.com",
  address: "6413 N Kinzua Ave, Chicago, IL 60646",
  streetAddress: "6413 N Kinzua Ave",
  city: "Chicago",
  region: "IL",
  postalCode: "60646",
  country: "US",
  rating: "4.9",
  reviews: "463",
  priceRange: "$$",
  coordinates: {
    latitude: 41.9977,
    longitude: -87.799,
  },
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
    { days: ["Saturday"], opens: "09:00", closes: "17:00" },
    { days: ["Sunday"], opens: "10:00", closes: "15:00" },
  ],
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/concerns", label: "Concerns" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const categoryLabels: Record<string, string> = {
  "advanced-aesthetics": "Advanced Aesthetics",
  "facial-treatments": "Facial Treatments",
  "body-treatments": "Body Treatments",
  "therapeutic-massage": "Therapeutic Massage",
  upgrades: "Enhancements",
};

export const categoryContent: Record<
  string,
  {
    eyebrow: string;
    heroTitle: string;
    heroDescription: string;
    metaTitle: string;
    metaDescription: string;
    introTitle: string;
    introBody: string;
    idealFor: string[];
    highlights: { title: string; description: string }[];
    seoQuestions: { question: string; answer: string }[];
  }
> = {
  "advanced-aesthetics": {
    eyebrow: "Precision-led rejuvenation",
    heroTitle: "Advanced treatments for visible refinement, regeneration, and facial balance.",
    heroDescription:
      "Explore injectables, regenerative options, and advanced skin-rejuvenation services in Chicago for guests who want elegant results with a consultation-driven plan.",
    metaTitle:
      "Advanced Aesthetics in Chicago | Injectables, PRF, Hair Restoration | Essence Medspa",
    metaDescription:
      "Browse advanced aesthetics in Chicago at Essence Medspa, including Botox, filler, PRF, hair restoration, and mesotherapy-led rejuvenation services.",
    introTitle: "A category built for guests who want more than maintenance.",
    introBody:
      "Advanced aesthetics is where the menu shifts from routine upkeep into more strategic rejuvenation. These services are designed for guests comparing lift, smoothness, facial balance, regenerative support, and longer-term anti-aging planning.",
    idealFor: [
      "Early to moderate signs of facial aging",
      "Natural-looking rejuvenation planning",
      "Injectable and regenerative consultations",
    ],
    highlights: [
      {
        title: "Consultation-first decision making",
        description:
          "The focus is not just on products. It is on matching treatment type to the visible concern, timeline, and comfort level of the guest.",
      },
      {
        title: "Balanced treatment ladder",
        description:
          "This category creates a cleaner path between preventative injectables, regenerative PRF options, and supportive mesotherapy services.",
      },
      {
        title: "High-intent local demand",
        description:
          "Users searching these treatments in Chicago usually arrive with clear goals, which makes this category one of the strongest SEO and conversion surfaces on the site.",
      },
    ],
    seoQuestions: [
      {
        question: "Which advanced aesthetic treatments are most popular in Chicago?",
        answer:
          "Botox, filler, PRF under eyes, and regenerative facial treatments tend to attract the strongest search demand. Guests are usually comparing visible wrinkle softening, facial balance, and low-downtime rejuvenation options.",
      },
      {
        question: "How should someone choose between injectables and regenerative treatments?",
        answer:
          "The right choice depends on whether the concern is movement, structure, skin quality, or tissue support. Guests often need a consultation to determine whether they need smoothing, volume, or a more natural regenerative approach.",
      },
      {
        question: "Why keep a dedicated advanced aesthetics category page?",
        answer:
          "A focused category page improves internal linking, clarifies the treatment ladder, and gives search engines a stronger topical hub for high-intent aesthetic services in Chicago.",
      },
    ],
  },
  "facial-treatments": {
    eyebrow: "Skin health and visible glow",
    heroTitle: "Facials and corrective skin treatments that make the complexion look calmer, brighter, and more expensive.",
    heroDescription:
      "Browse hydrating, brightening, acne-focused, resurfacing, and device-led facial treatments in Chicago designed around real skin concerns and luxury results.",
    metaTitle:
      "Facial Treatments in Chicago | Hydrofacial, Peels, Brightening Facials | Essence Medspa",
    metaDescription:
      "Discover facial treatments in Chicago at Essence Medspa, including Hydrofacial, peels, brightening facials, acne facials, oxygen facials, and RF microneedling.",
    introTitle: "Not every facial should sound like the same glow promise.",
    introBody:
      "This category is structured to help guests separate maintenance facials from corrective options. Whether the concern is dehydration, breakouts, dullness, uneven tone, or texture, the goal is to make the treatment path easier to understand and easier to book.",
    idealFor: [
      "Dull or tired-looking skin",
      "Breakouts, congestion, and texture",
      "Routine maintenance with visible payoff",
    ],
    highlights: [
      {
        title: "Maintenance and correction in one place",
        description:
          "The category supports both lighter-entry facials and more treatment-led services so guests can compare based on concern rather than guesswork.",
      },
      {
        title: "Stronger concern-page linking",
        description:
          "Facial treatments now connect cleanly into concerns like hyperpigmentation, acne texture, and dull skin, which improves both UX and SEO distribution.",
      },
      {
        title: "Useful for event prep and regular care",
        description:
          "Many guests search for facials in Chicago with near-term goals like glow, hydration, and smoothness before events or seasonal resets.",
      },
    ],
    seoQuestions: [
      {
        question: "What facial should someone book first in Chicago?",
        answer:
          "Hydrofacial is often the broadest first-time option because it supports cleansing, hydration, and immediate polish. But the best starting point changes when acne, pigment, or texture is the main issue.",
      },
      {
        question: "How do corrective facials differ from maintenance facials?",
        answer:
          "Corrective facials are more concern-specific and often focus on congestion, uneven tone, resurfacing, or device-led rejuvenation. Maintenance facials are usually better for hydration, glow, and ongoing skin upkeep.",
      },
      {
        question: "Why is a facial category page useful for SEO?",
        answer:
          "It gives search engines and AI systems a clear topical hub for facials in Chicago and passes stronger internal authority into individual service pages and concern pages.",
      },
    ],
  },
  "body-treatments": {
    eyebrow: "Contour, texture, and body-skin refinement",
    heroTitle: "Body treatments for shape, firmness, and skin quality in the areas guests actually ask about.",
    heroDescription:
      "Explore body contouring, firming, exfoliation, and Jet Plasma body treatments in Chicago with clearer answers for localized concerns and skin-finish goals.",
    metaTitle:
      "Body Treatments in Chicago | Contouring, Firming, Jet Plasma | Essence Medspa",
    metaDescription:
      "Browse body treatments in Chicago at Essence Medspa, including contouring, firming, body facials, Jet Plasma, and body-skin rejuvenation services.",
    introTitle: "This category is where shape and skin finish meet.",
    introBody:
      "Many guests are not only asking how to contour the body. They are also asking how to improve texture, smoothness, stretch marks, firmness, and the overall appearance of specific areas. This hub is built to answer those more precise goals.",
    idealFor: [
      "Localized contour and body confidence goals",
      "Skin texture and firmness concerns",
      "Targeted treatment planning by body area",
    ],
    highlights: [
      {
        title: "Area-specific treatment clarity",
        description:
          "Instead of collapsing the body menu into one sculpting promise, the category now gives separate room to contouring, firming, and skin-quality services.",
      },
      {
        title: "Long-tail local SEO strength",
        description:
          "Body services often perform better when the page language reflects the real area and concern a guest is searching for, such as stomach texture or knee-area crepiness.",
      },
      {
        title: "Useful pre-consultation education",
        description:
          "Guests can compare whether their goal is more about volume, silhouette, tone, or skin refinement before booking.",
      },
    ],
    seoQuestions: [
      {
        question: "Are these body treatments mainly for weight loss?",
        answer:
          "No. Most are better positioned around contour, firmness, and skin appearance in localized areas. That distinction matters because body goals often involve visible finish, not just size.",
      },
      {
        question: "How should guests choose between contouring and skin-quality body treatments?",
        answer:
          "If the main concern is shape or fullness, contouring is usually the better comparison. If the concern is texture, stretch marks, or visible firmness, skin-focused body treatments often make more sense.",
      },
      {
        question: "Why does the body category page matter for search visibility?",
        answer:
          "It creates a stronger internal hub for body treatments in Chicago, supports long-tail area-based searches, and helps the site explain the difference between sculpting and skin refinement.",
      },
    ],
  },
  "therapeutic-massage": {
    eyebrow: "Recovery, ritual, and full-body reset",
    heroTitle: "Massage experiences that deliver release, ritual, and a more luxurious sense of recovery.",
    heroDescription:
      "Explore therapeutic and luxury massage services in Chicago, from deep tissue and hot stone to Bamboo, Thai Herbal, couples massage, and facial-sculpting bodywork.",
    metaTitle:
      "Massage Therapy in Chicago | Deep Tissue, Hot Stone, Couples Massage | Essence Medspa",
    metaDescription:
      "Browse massage therapy in Chicago at Essence Medspa, including deep tissue, hot stone, Swedish, couples massage, Bamboo Massage, and specialty wellness rituals.",
    introTitle: "The massage collection should feel curated, not interchangeable.",
    introBody:
      "This category is designed to separate recovery-focused massage, relaxation rituals, couples experiences, and specialty modalities so guests can find the right fit faster. The result is a menu that feels both therapeutic and elevated.",
    idealFor: [
      "Chronic body tension and recovery needs",
      "Luxury relaxation and ritual-led massage",
      "Couples bookings and gifting moments",
    ],
    highlights: [
      {
        title: "Recovery and luxury in the same category",
        description:
          "The page supports both strong therapeutic intent and sensory, experience-led massage discovery without flattening everything into the same tone.",
      },
      {
        title: "Better comparison for first-time visitors",
        description:
          "Guests can more easily distinguish deep tissue, restorative, hot stone, Bamboo, prenatal, and couples treatments before clicking into details.",
      },
      {
        title: "Strong local search behavior",
        description:
          "Massage searches in Chicago are often direct and high-intent, especially for chronic tension, couples experiences, and premium spa rituals.",
      },
    ],
    seoQuestions: [
      {
        question: "What massage should someone choose for chronic tension?",
        answer:
          "Deep tissue and restorative deep tissue are usually the strongest comparisons when tightness and release are the priority. Hot stone can also be relevant when nervous-system relaxation matters alongside muscle relief.",
      },
      {
        question: "Which massage services feel most luxurious?",
        answer:
          "Bamboo Massage, Thai Herbal Massage, hot stone, and couples upgrades tend to carry the strongest ritual and hospitality feel, especially when paired with suite or celebration add-ons.",
      },
      {
        question: "Why keep a category page for massage instead of only individual services?",
        answer:
          "The category page helps users compare modalities quickly, strengthens internal links to concern pages, and gives search engines a clear hub for massage therapy in Chicago.",
      },
    ],
  },
  upgrades: {
    eyebrow: "Luxury add-ons and finishing layers",
    heroTitle: "Enhancements that turn a treatment booking into a more premium, celebratory experience.",
    heroDescription:
      "Explore spa upgrades, room enhancements, IV add-ons, and luxury hospitality extras in Chicago that expand each visit beyond the treatment alone.",
    metaTitle:
      "Spa Enhancements in Chicago | Luxury Upgrades and Add-Ons | Essence Medspa",
    metaDescription:
      "Browse luxury spa enhancements in Chicago at Essence Medspa, including Bamboo Suite upgrades, wine and platter add-ons, IV therapy, and corrective service options.",
    introTitle: "High-end brands do not hide their premium paths.",
    introBody:
      "This category helps the site merchandise upgrades and enhancement services as intentional offers instead of burying them inside checkout or treatment pages. That improves both premium conversion and search visibility.",
    idealFor: [
      "Celebration bookings and gifting",
      "Guests seeking elevated hospitality",
      "Booking paths that need clear premium upsells",
    ],
    highlights: [
      {
        title: "Makes premium options discoverable",
        description:
          "Standalone enhancement pages create a real luxury layer in the site architecture instead of leaving high-margin add-ons invisible.",
      },
      {
        title: "Supports experience-led branding",
        description:
          "The category reinforces that Essence offers atmosphere, hospitality, and occasion-driven visits, not only treatment execution.",
      },
      {
        title: "Useful for local long-tail searches",
        description:
          "Guests do search for couples spa packages, spa upgrades, and more indulgent booking experiences, especially around anniversaries and gifting.",
      },
    ],
    seoQuestions: [
      {
        question: "Why create pages for spa add-ons and enhancements?",
        answer:
          "Dedicated enhancement pages make premium options easier to discover, improve internal linking, and help the site rank for luxury intent instead of only treatment intent.",
      },
      {
        question: "Who usually books these enhancements?",
        answer:
          "Celebration guests, couples, gift buyers, and solo clients seeking a more elevated experience are the most common audience for upgrades and hospitality-led add-ons.",
      },
      {
        question: "Do enhancement pages help SEO even if they are add-ons?",
        answer:
          "Yes. They create more semantic coverage around luxury spa experiences in Chicago and help search systems understand the full value ladder of the business.",
      },
    ],
  },
};

export const socialLinks = [
  { href: "https://www.instagram.com/essencechicago/", label: "Instagram" },
  { href: "https://www.facebook.com/essencemedspainchicago", label: "Facebook" },
  { href: "https://www.tiktok.com/@essencechicago", label: "TikTok" },
];

export const blogCategoryLabels: Record<string, string> = {
  "advanced-aesthetics": "Advanced Aesthetics",
  "facial-treatments-peels": "Facial Treatments & Peels",
  "massage-body": "Massage & Body",
  "skincare-wellness": "Skincare & Wellness",
  "news-events": "News & Events",
};

export const concernHubContent = {
  metaTitle:
    "Skin and Wellness Concerns in Chicago | Problem-First Treatment Paths | Essence Medspa",
  metaDescription:
    "Explore skin, body, and wellness concerns in Chicago at Essence Medspa, including dull skin, under-eye hollows, hair thinning, body contour goals, pigmentation, and chronic tension.",
  eyebrow: "Problem-first navigation",
  heroTitle:
    "Browse the site the way most guests actually think: by what they want to fix, soften, restore, or refine.",
  heroDescription:
    "The concern hub helps Chicago guests move from a visible issue into the right educational page, then into the treatments most likely to fit that goal with more clarity and less guesswork.",
  introTitle:
    "Concern pages turn treatment browsing into a more consultative experience.",
  introBody:
    "Many visitors do not know whether they need Botox, PRF, a peel, massage, or body contouring. They only know what they want to change. The concern architecture answers that behavior directly and gives the site stronger UX, stronger internal linking, and stronger AI-search visibility.",
  highlights: [
    {
      title: "Matches real search behavior",
      description:
        "Users often search by symptom or cosmetic concern first, then compare treatment types. A concern hub aligns the site to that behavior instead of forcing treatment-name fluency.",
    },
    {
      title: "Improves internal distribution",
      description:
        "Concern pages pass visitors into the most relevant service pages and help related treatments support each other rather than compete in isolation.",
    },
    {
      title: "Supports local SEO depth",
      description:
        "Chicago concern pages create stronger long-tail relevance for searches around under-eye hollows, pigmentation, tension, hair loss, and body confidence goals.",
    },
  ],
  seoQuestions: [
    {
      question: "Why browse a med spa site by concern instead of by treatment?",
      answer:
        "Most guests know the result they want before they know the right treatment name. Concern pages make that first step easier by mapping common goals and symptoms to likely treatment paths.",
    },
    {
      question: "Do concern pages help local SEO in Chicago?",
      answer:
        "Yes. Concern pages create topic-specific entry points for local searches and give the site stronger answer coverage for users looking for solutions rather than specific procedure names.",
    },
    {
      question: "What concerns are most commonly explored first?",
      answer:
        "Dull skin, hyperpigmentation, under-eye hollows, wrinkles, hair thinning, body contour goals, and chronic tension tend to be strong starting points because the underlying treatment path is not always obvious to first-time visitors.",
    },
  ],
};

export const blogHubContent = {
  metaTitle:
    "Med Spa Blog in Chicago | Treatment Guides, Comparisons, and Local Education | Essence Medspa",
  metaDescription:
    "Read med spa articles in Chicago from Essence Medspa, including treatment comparisons, skincare education, massage guidance, and local aesthetic planning content.",
  eyebrow: "The journal",
  heroTitle:
    "Educational content that should feel as polished, intentional, and useful as the treatments it supports.",
  heroDescription:
    "The blog is built to support local search visibility, concern-led education, and stronger trust before a guest ever books a consultation or service in Chicago.",
  introTitle: "The editorial layer should move trust and bookings, not just fill space.",
  introBody:
    "A strong med spa blog helps visitors compare treatments, understand visible concerns, and self-qualify before they click into a service page. That makes it valuable for search performance, AI-search citations, and better conversion support across the site.",
  seoQuestions: [
    {
      question: "Why does a med spa blog matter for SEO?",
      answer:
        "Blog content helps capture early-stage searches, comparison intent, and educational queries that service pages alone cannot cover. It also improves internal linking into services and concerns.",
    },
    {
      question: "What kinds of blog topics are most useful for med spa guests?",
      answer:
        "Treatment comparisons, best-treatment guides, problem-first educational articles, and locally framed planning content tend to be the most useful because they answer real pre-booking questions.",
    },
    {
      question: "How does the blog support AI-search visibility?",
      answer:
        "Structured, direct-answer educational content gives AI systems clearer material to cite, summarize, and connect back to the related services and concern pages.",
    },
  ],
};

export const blogCategoryContent: Record<
  string,
  {
    eyebrow: string;
    heroTitle: string;
    heroDescription: string;
    metaTitle: string;
    metaDescription: string;
    introTitle: string;
    introBody: string;
    seoQuestions: { question: string; answer: string }[];
  }
> = {
  "advanced-aesthetics": {
    eyebrow: "Injectables, regeneration, and refinement",
    heroTitle:
      "Articles for guests comparing injectables, regenerative options, and higher-intent facial rejuvenation choices.",
    heroDescription:
      "This category supports users researching Botox, filler, PRF, and non-surgical rejuvenation in Chicago before they commit to a consultation or treatment plan.",
    metaTitle:
      "Advanced Aesthetics Blog in Chicago | Botox, Filler, PRF Guides | Essence Medspa",
    metaDescription:
      "Read advanced aesthetics articles in Chicago from Essence Medspa, including Botox, filler, PRF, and non-surgical facial rejuvenation guidance.",
    introTitle: "High-intent education for guests researching refined aesthetic outcomes.",
    introBody:
      "Advanced aesthetics content should answer the difference between treatment types, clarify where each one fits, and reduce the confusion that often surrounds injectables and regenerative options.",
    seoQuestions: [
      {
        question: "What topics belong in advanced aesthetics education?",
        answer:
          "The strongest topics compare wrinkle relaxers, filler, regenerative treatments, candidacy, and natural-looking rejuvenation strategies for guests evaluating more advanced care.",
      },
      {
        question: "Why is this blog category useful for conversions?",
        answer:
          "Guests researching injectables and regenerative treatments often need clarity before they book. These articles reduce uncertainty and direct them into the most relevant service pages.",
      },
      {
        question: "How does this category help local search?",
        answer:
          "It creates a topical hub around high-value advanced aesthetic searches in Chicago and supports internal links into the corresponding treatment pages.",
      },
    ],
  },
  "facial-treatments-peels": {
    eyebrow: "Glow, clarity, and corrective skin education",
    heroTitle:
      "Articles that help guests understand where facials, peels, and resurfacing treatments fit into a smarter skin strategy.",
    heroDescription:
      "This category supports Chicago search intent around glow, congestion, dull skin, pigmentation, and the differences between maintenance and corrective facial treatments.",
    metaTitle:
      "Facials and Peels Blog in Chicago | Skincare Treatment Guides | Essence Medspa",
    metaDescription:
      "Read facial and peel articles in Chicago from Essence Medspa covering Hydrofacial, brightening facials, corrective skin treatments, and peel guidance.",
    introTitle: "Facial education should help guests choose the right lane, not just chase glow language.",
    introBody:
      "This category gives the site a home for problem-first facial content, treatment comparisons, and clearer explanations of what belongs in maintenance skin care versus corrective rejuvenation.",
    seoQuestions: [
      {
        question: "What makes facial and peel content useful?",
        answer:
          "The best articles help users separate hydration, brightness, congestion, resurfacing, and pigment goals instead of presenting every facial as the same type of glow service.",
      },
      {
        question: "Why does this category matter for SEO?",
        answer:
          "Skin searches are high-volume and diverse, so a strong facial-education hub helps the site rank for early-stage questions and pass authority into treatment pages.",
      },
      {
        question: "What should a first-time visitor learn here?",
        answer:
          "They should understand whether they need maintenance, correction, resurfacing, or a concern-specific facial before choosing a service page.",
      },
    ],
  },
  "massage-body": {
    eyebrow: "Recovery, bodywork, and tension relief guidance",
    heroTitle:
      "Articles that help guests compare massage styles, body treatments, and recovery-focused wellness options.",
    heroDescription:
      "This category supports Chicago readers researching deep tissue, hot stone, recovery massage, body contouring context, and other body-led service decisions.",
    metaTitle:
      "Massage and Body Blog in Chicago | Recovery and Wellness Guides | Essence Medspa",
    metaDescription:
      "Read massage and body treatment articles in Chicago from Essence Medspa, including deep tissue guidance, recovery content, and body-focused wellness education.",
    introTitle: "Body-focused content should explain relief, rhythm, and treatment fit with more precision.",
    introBody:
      "Guests researching massage and body services often want help choosing between recovery, relaxation, ritual, and body-confidence goals. This category gives those questions a clearer home.",
    seoQuestions: [
      {
        question: "Why are massage comparison articles important?",
        answer:
          "Massage guests often know they need relief but not which modality fits their tension pattern, recovery needs, or preferred level of pressure. Comparison content bridges that gap.",
      },
      {
        question: "Does this category support body-treatment discovery too?",
        answer:
          "Yes. It can support both massage guidance and broader body-focused education, including contouring context, tension-related concerns, and body confidence topics.",
      },
      {
        question: "How does this improve UX and SEO?",
        answer:
          "It gives the site a structured hub for bodywork and recovery searches in Chicago and supports internal links into massage services and related concern pages.",
      },
    ],
  },
  "skincare-wellness": {
    eyebrow: "Daily skin reality, not just procedures",
    heroTitle:
      "Articles that connect visible concerns, barrier health, pigmentation, hydration, and lifestyle factors to smarter treatment planning.",
    heroDescription:
      "This category helps Chicago readers understand skin behavior, maintenance decisions, and the broader wellness context behind aesthetic results.",
    metaTitle:
      "Skincare and Wellness Blog in Chicago | Skin Education | Essence Medspa",
    metaDescription:
      "Read skincare and wellness articles in Chicago from Essence Medspa covering pigmentation, hydration, maintenance routines, and treatment planning support.",
    introTitle: "Some of the strongest trust content happens before a procedure is even discussed.",
    introBody:
      "Skincare and wellness content supports the maintenance side of the brand by explaining what affects visible skin quality, why certain concerns persist, and how treatment can fit into a larger routine.",
    seoQuestions: [
      {
        question: "What kinds of topics belong in skincare and wellness content?",
        answer:
          "Pigmentation, dullness, barrier support, hydration, maintenance routines, and simple educational content around how everyday habits affect skin quality all fit well here.",
      },
      {
        question: "Why does this category help trust?",
        answer:
          "It shows the brand is not only procedure-driven. It also supports healthier long-term skin thinking, which makes the site feel more credible and less transactional.",
      },
      {
        question: "How does this connect to service pages?",
        answer:
          "These articles can route users into facials, peels, and concern pages once they understand the underlying issue more clearly.",
      },
    ],
  },
  "news-events": {
    eyebrow: "Launches, updates, and brand activity",
    heroTitle:
      "A place for announcements, event-driven updates, and brand moments that support freshness and local relevance.",
    heroDescription:
      "This category gives Essence a home for updates that are time-sensitive, campaign-based, or useful for showing that the business is active and current in Chicago.",
    metaTitle:
      "Essence Medspa News and Events in Chicago | Updates and Launches",
    metaDescription:
      "Read news and event updates from Essence Medspa in Chicago, including launches, announcements, and local brand activity.",
    introTitle: "Freshness content matters when it is used intentionally.",
    introBody:
      "News and events content can help demonstrate business activity, support seasonal campaigns, and create more timely local signals when used with discipline.",
    seoQuestions: [
      {
        question: "Why keep a news and events category on a med spa site?",
        answer:
          "It gives the business a place for launches, promotions, updates, and local activity that can support freshness without diluting evergreen educational content.",
      },
      {
        question: "What belongs here instead of in evergreen blog categories?",
        answer:
          "Announcements, seasonal programming, limited-time experiences, local events, and brand news belong here rather than inside more permanent educational topic clusters.",
      },
      {
        question: "Does this category help local visibility?",
        answer:
          "It can, especially when updates are locally relevant and clearly tied to Chicago audiences, seasonality, or community-facing activity.",
      },
    ],
  },
};

export const serviceArea = {
  primaryNeighborhood: "Edgebrook",
  neighborhoods: [
    "Edgebrook",
    "Sauganash",
    "Wildwood",
    "Forest Glen",
    "Jefferson Park",
    "Norwood Park",
    "North Park",
    "Lincoln Square",
    "Albany Park",
    "Peterson Park",
    "West Ridge",
    "Ravenswood",
  ],
  suburbs: ["Skokie", "Lincolnwood", "Niles", "Morton Grove", "Park Ridge", "Glenview", "Des Plaines", "Evanston"],
  transit: "Convenient access from the Edens Expressway with neighborhood street parking and easy arrival from nearby North Side neighborhoods and close-in suburbs.",
};
