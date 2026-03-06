import { defineCollection, z } from "astro:content";

const services = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    category: z.enum([
      "advanced-aesthetics",
      "facial-treatments",
      "body-treatments",
      "therapeutic-massage",
      "upgrades",
    ]),
    price: z.string(),
    duration: z.string().optional(),
    shortDescription: z.string(),
    tagline: z.string().optional(),
    benefits: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string().optional(),
      }),
    ),
    whatToExpect: z
      .array(
        z.object({
          step: z.number(),
          title: z.string(),
          duration: z.string().optional(),
          description: z.string(),
        }),
      )
      .optional(),
    idealFor: z.array(z.string()).optional(),
    notRecommendedFor: z.array(z.string()).optional(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    relatedServices: z.array(z.string()),
    concerns: z.array(z.string()),
    featured: z.boolean().default(false),
    badge: z.string().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

const concerns = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    description: z.string(),
    summary: z.string().optional(),
    icon: z.string(),
    image: z.string(),
    services: z.array(z.string()),
    order: z.number(),
    causes: z.array(z.string()).optional(),
    treatmentGoals: z.array(z.string()).optional(),
    localNote: z.string().optional(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum([
      "advanced-aesthetics",
      "facial-treatments-peels",
      "massage-body",
      "skincare-wellness",
      "news-events",
    ]),
    primaryKeyword: z.string(),
    author: z.string().default("Essence Medspa"),
    featured: z.boolean().default(false),
    relatedServices: z.array(z.string()).optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

export const collections = { services, concerns, blog };
