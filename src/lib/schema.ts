import { company, serviceArea, socialLinks } from "../data/site";

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": "https://www.essence-medspa.com/#business",
    name: company.name,
    url: "https://www.essence-medspa.com",
    telephone: company.phoneE164,
    email: company.email,
    priceRange: company.priceRange,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: company.rating,
      reviewCount: company.reviews,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: company.city,
      addressRegion: company.region,
      postalCode: company.postalCode,
      addressCountry: company.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.coordinates.latitude,
      longitude: company.coordinates.longitude,
    },
    openingHoursSpecification: company.hours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.opens,
      closes: entry.closes,
    })),
    areaServed: [
      {
        "@type": "City",
        name: company.city,
      },
      ...serviceArea.neighborhoods.map((name) => ({
        "@type": "City",
        name: `${name}, Chicago`,
      })),
      ...serviceArea.suburbs.map((name) => ({
        "@type": "City",
        name,
      })),
    ],
    sameAs: socialLinks.map((item) => item.href),
  };
}

export function breadcrumbSchema(items: { href: string; label: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, "https://www.essence-medspa.com").toString(),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  category,
  price,
  url,
}: {
  name: string;
  description: string;
  category: string;
  price: string;
  url: string;
}) {
  const numericPrice = price.replace(/[^0-9.]/g, "");

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: category,
    description,
    url,
    areaServed: {
      "@type": "City",
      name: `${serviceArea.primaryNeighborhood}, Chicago`,
    },
    provider: {
      "@id": "https://www.essence-medspa.com/#business",
    },
    offers: numericPrice
      ? {
          "@type": "Offer",
          price: numericPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url,
        }
      : undefined,
  };
}

export function webpageSchema({
  title,
  description,
  url,
  about,
}: {
  title: string;
  description: string;
  url: string;
  about: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: title,
    description,
    url,
    about: {
      "@type": "Thing",
      name: about,
    },
  };
}

export function itemListSchema({
  title,
  url,
  items,
}: {
  title: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    url,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}
