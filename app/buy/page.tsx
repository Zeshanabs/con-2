import type { Metadata } from "next";
import { ListingsExplorer } from "@/components/listings/ListingsExplorer";
import { parseFilters, type Filters } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Buy Property in Islamabad — Houses, Plots & Apartments",
  description: "Verified houses, plots, apartments and commercial property for sale in DHA Phase 2, Gulberg Residencia, Bahria Enclave, B-17 and more.",
  alternates: { canonical: "/buy" },
};
const preset: Partial<Filters> = { purposes: ["sale"] };
type SP = Record<string, string | string[] | undefined>;
export default function BuyPage({ searchParams }: { searchParams: SP }) {
  return <ListingsExplorer initial={parseFilters(searchParams, preset)} preset={preset} />;
}
