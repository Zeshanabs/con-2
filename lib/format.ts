/** PKR formatting in the local Lac / Crore convention. */
export function formatPKR(n: number, opts: { short?: boolean } = {}) {
  if (n >= 1e7) {
    const v = +(n / 1e7).toFixed(2);
    return `${opts.short ? "" : "PKR "}${v} ${opts.short ? "Cr" : "Crore"}`;
  }
  if (n >= 1e5) {
    const v = +(n / 1e5).toFixed(2);
    return `${opts.short ? "" : "PKR "}${v} ${opts.short ? "L" : "Lac"}`;
  }
  return `${opts.short ? "" : "PKR "}${n.toLocaleString("en-PK")}`;
}
export function priceLabel(price: number, purpose: "sale" | "rent", short = false) {
  return formatPKR(price, { short }) + (purpose === "rent" ? (short ? "/mo" : " / month") : "");
}
export function formatNumber(n: number) {
  return Math.round(n).toLocaleString("en-PK");
}
export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
