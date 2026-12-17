import type { Metadata } from "next";
import { ListingsExplorer } from "@/components/listings/ListingsExplorer";
import { parseFilters, type Filters } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Property for Rent in Islamabad — Houses, Apartments & Offices",
  description: "Verified houses, portions, apartments and offices for rent across Islamabad. Genuine photos and fast WhatsApp replies.",
  alternates: { canonical: "/rent" },
};
const preset: Partial<Filters> = { purposes: ["rent"] };
type SP = Record<string, string | string[] | undefined>;
export default function RentPage({ searchParams }: { searchParams: SP }) {
  return <ListingsExplorer initial={parseFilters(searchParams, preset)} preset={preset} />;
}
