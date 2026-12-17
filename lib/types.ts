export type Purpose = "sale" | "rent";
export type PropertyType = "house" | "plot" | "apartment" | "commercial" | "farmhouse";

export interface Listing {
  id: string;
  slug: string;
  title: string;
  purpose: Purpose;
  type: PropertyType;
  city: string;
  citySlug: string;
  society: string;
  societySlug: string;
  address: string;
  price: number;
  areaMarla: number;
  areaLabel: string;
  sqft: number;
  beds: number;
  baths: number;
  lat: number;
  lng: number;
  verified: boolean;
  featured: boolean;
  status: "available" | "sold";
  postedAt: string;
  images: string[];
  description: string;
  amenities: string[];
}

export interface Society {
  slug: string;
  name: string;
  kind: string;
  lat: number;
  lng: number;
  image: string;
  blurb: string;
  avg: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  name: string;
  location: string;
  developer: string;
  status: string;
  image: string;
  units: string;
  priceFrom: number;
  downPayment: number;
  months: number;
  monthlyFrom: number;
  possession: string;
  features: string[];
}
