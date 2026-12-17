import { ListingCardSkeleton } from "../ListingCard";
/** Skeleton shown by loading.tsx while a listings route renders. */
export function ListingsSkeleton() {
  return (
    <div className="mx-auto max-w-[1720px] px-4 pt-6 lg:px-6" role="status" aria-label="Loading properties">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_minmax(380px,36%)]">
        <div className="hidden h-[640px] rounded-card bg-white p-5 shadow-card lg:block">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton mb-6 h-12 rounded" />)}
        </div>
        <div>
          <div className="skeleton h-9 w-2/3 rounded" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => <ListingCardSkeleton key={i} />)}
          </div>
        </div>
        <div className="skeleton hidden h-[calc(100vh-108px)] rounded-card xl:block" />
      </div>
    </div>
  );
}
