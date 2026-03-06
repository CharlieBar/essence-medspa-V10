import { getCollection } from "astro:content";

export async function getServices() {
  return (await getCollection("services")).sort((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );
}

export async function getFeaturedServices() {
  return (await getServices()).filter((service) => service.data.featured);
}

export async function getConcerns() {
  return (await getCollection("concerns")).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

export async function getPosts() {
  return (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}
