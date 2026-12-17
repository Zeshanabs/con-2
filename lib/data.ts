/**
 * Content access layer. ALL site content lives in /data/*.json —
 * edit those files (or export from /admin) to change listings, projects, etc.
 */
import listingsFile from "@/data/listings.json";
import societiesFile from "@/data/societies.json";
import projectsFile from "@/data/projects.json";
import site from "@/data/site.json";
import tendersFile from "@/data/tenders.json";
import testimonialsFile from "@/data/testimonials.json";
import blogFile from "@/data/blog.json";
import construction from "@/data/construction.json";
import type { Listing, Project, Society, PropertyType } from "./types";

export const listings = listingsFile.listings as Listing[];
export const societies = societiesFile.societies as Society[];
export const projects = projectsFile.projects as Project[];
export const tenders = tendersFile;
export const testimonials = testimonialsFile.testimonials;
export const posts = blogFile.posts;
export { site, construction };

export const TYPE_LABELS: Record<PropertyType, string> = {
  house: "Houses",
  plot: "Plots",
  apartment: "Apartments",
  commercial: "Commercial",
  farmhouse: "Farmhouses",
};
export const TYPE_SINGULAR: Record<PropertyType, string> = {
  house: "House",
  plot: "Plot",
  apartment: "Apartment",
  commercial: "Commercial",
  farmhouse: "Farmhouse",
};

export function listingUrl(l: Pick<Listing, "citySlug" | "societySlug" | "slug">) {
  return `/properties/${l.citySlug}/${l.societySlug}/${l.slug}`;
}
export function getListing(society: string, slug: string) {
  return listings.find((l) => l.societySlug === society && l.slug === slug);
}
export function getSociety(slug: string) {
  return societies.find((s) => s.slug === slug);
}
export function similarListings(l: Listing, n = 3) {
  return listings
    .filter((x) => x.id !== l.id && x.status !== "sold")
    .map((x) => ({ x, score: (x.type === l.type ? 2 : 0) + (x.societySlug === l.societySlug ? 2 : 0) + (x.purpose === l.purpose ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.x);
}
export function countByType(type: PropertyType) {
  return listings.filter((l) => l.type === type && l.status !== "sold").length;
}
