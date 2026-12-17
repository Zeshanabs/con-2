import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl md:text-5xl">This page has <em className="em">moved</em></h1>
      <p className="mt-4 max-w-md text-navy/65">The property may have been sold or the link is out of date. Browse our latest verified listings instead.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/properties" className="btn-navy">Browse properties</Link>
        <Link href="/" className="btn-outline">Home</Link>
      </div>
    </section>
  );
}
