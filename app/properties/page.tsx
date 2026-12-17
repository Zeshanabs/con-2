import type { Metadata } from "next";
import { ListingsExplorer } from "@/components/listings/ListingsExplorer";
import { parseFilters } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent in Islamabad",
  description: "Browse verified houses, plots, apartments, commercial and farmhouses in Islamabad. Filter by price, area, bedrooms and society, with a live map.",
  alternates: { canonical: "/properties" },
};

type SP = Record<string, string | string[] | undefined>;
export default function PropertiesPage({ searchParams }: { searchParams: SP }) {
  return <ListingsExplorer initial={parseFilters(searchParams)} />;
}
