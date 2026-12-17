/** Tender status pill. Colours per status can be edited here. */
const STYLES: Record<string, string> = {
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Ongoing: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Awarded: "bg-bronze-50 text-bronze-700 ring-bronze/30",
  Bidding: "bg-amber-50 text-amber-700 ring-amber-600/20",
};
export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3 py-1 text-[11.5px] font-semibold ring-1 ring-inset sm:self-center ${STYLES[status] ?? "bg-ivory text-navy ring-line"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
