import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listings, getListing, listingUrl, similarListings, site, TYPE_SINGULAR } from "@/lib/data";
import { priceLabel, formatDate } from "@/lib/format";
import { Gallery } from "@/components/detail/Gallery";
import { PaymentCalculator } from "@/components/detail/PaymentCalculator";
import { ContactPanel, MobileContactBar } from "@/components/detail/ContactPanel";
import { DynamicMap } from "@/components/listings/MapLoader";
import { ListingCard } from "@/components/ListingCard";
import { Icon, type IconName } from "@/components/Icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return listings.map((l) => ({ society: l.societySlug, slug: l.slug }));
}

type Params = { params: { society: string; slug: string } };

export function generateMetadata({ params }: Params): Metadata {
  const l = getListing(params.society, params.slug);
  if (!l) return {};
  const desc = `${priceLabel(l.price, l.purpose)} · ${l.areaLabel}${l.beds ? ` · ${l.beds} beds` : ""} — ${l.description.slice(0, 120)}…`;
  return {
    title: l.title,
    description: desc,
    alternates: { canonical: listingUrl(l) },
    openGraph: { type: "website", title: `${l.title} — ${priceLabel(l.price, l.purpose)}`, description: desc, url: listingUrl(l), images: l.images.slice(0, 3).map((url) => ({ url, width: 1600, height: 1067, alt: l.title })) },
    twitter: { card: "summary_large_image", title: l.title, description: desc, images: [l.images[0]] },
  };
}

export default function ListingPage({ params }: Params) {
  const l = getListing(params.society, params.slug);
  if (!l) notFound();
  const url = `${site.url}${listingUrl(l)}`;
  const similar = similarListings(l, 3);

  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "home", label: "Type", value: TYPE_SINGULAR[l.type] },
    { icon: "area", label: "Area", value: `${l.areaLabel}${l.type !== "plot" && !l.areaLabel.includes("sq ft") ? ` (${l.sqft.toLocaleString()} sq ft)` : ""}` },
    ...(l.beds ? [{ icon: "bed" as IconName, label: "Bedrooms", value: String(l.beds) }] : []),
    ...(l.baths ? [{ icon: "bath" as IconName, label: "Bathrooms", value: String(l.baths) }] : []),
    { icon: "tag", label: "Purpose", value: l.purpose === "sale" ? "For sale" : "For rent" },
    { icon: "calendar", label: "Listed", value: formatDate(l.postedAt) },
    { icon: "shield", label: "Documents", value: l.verified ? "Title & NOC checked" : "Pending check" },
    { icon: "file", label: "Reference", value: l.id },
  ];

  // schema.org RealEstateListing structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: l.title,
    description: l.description,
    url,
    image: l.images,
    datePosted: l.postedAt,
    offers: {
      "@type": "Offer",
      price: l.price,
      priceCurrency: "PKR",
      availability: l.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      businessFunction: l.purpose === "rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
      seller: { "@type": "RealEstateAgent", name: site.legalName, telephone: site.phoneIntl },
    },
    about: {
      "@type": l.type === "apartment" ? "Apartment" : l.type === "plot" ? "Landform" : l.type === "commercial" ? "Place" : "SingleFamilyResidence",
      name: l.title,
      ...(l.beds ? { numberOfRooms: l.beds, numberOfBedrooms: l.beds, numberOfBathroomsTotal: l.baths } : {}),
      floorSize: { "@type": "QuantitativeValue", value: l.sqft, unitCode: "FTK" },
      address: { "@type": "PostalAddress", streetAddress: l.address, addressLocality: l.city, addressRegion: "Islamabad Capital Territory", addressCountry: "PK" },
      geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
    },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Properties", item: `${site.url}/properties` },
      { "@type": "ListItem", position: 2, name: l.society, item: `${site.url}/properties/islamabad/${l.societySlug}` },
      { "@type": "ListItem", position: 3, name: l.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <MobileContactBar listing={l} pageUrl={url} />
      <div className="container pb-28 pt-6 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-navy/55">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-bronze">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={l.purpose === "rent" ? "/rent" : "/buy"} className="hover:text-bronze">{l.purpose === "rent" ? "Rent" : "Buy"}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/properties/islamabad/${l.societySlug}`} className="hover:text-bronze">{l.society}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="line-clamp-1 text-navy/80">{l.title}</li>
          </ol>
        </nav>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2">
              {l.verified && <span className="pill bg-white text-[10px] text-navy shadow-card"><Icon name="shield" size={13} className="text-bronze" /> Verified by Kharal&apos;s</span>}
              <span className={`pill text-[10px] text-white ${l.purpose === "rent" ? "bg-bronze" : "bg-navy"}`}>{l.purpose === "rent" ? "For rent" : "For sale"}</span>
              {l.status === "sold" && <span className="pill bg-navy-400 text-[10px] text-white">Sold</span>}
            </div>
            <h1 className="mt-3 text-[1.75rem] leading-tight md:text-[2.4rem]">{l.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-navy/60"><Icon name="pin" size={16} /> {l.address}</p>
          </div>
          <p className="text-3xl font-bold tracking-tight md:text-4xl">{priceLabel(l.price, l.purpose)}</p>
        </div>

        <div className="mt-6">
          <Gallery images={l.images} title={l.title} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-10">
            <section aria-labelledby="facts-h" className="rounded-card bg-white p-6 shadow-card">
              <h2 id="facts-h" className="text-xl">Key facts</h2>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-bronze"><Icon name={f.icon} size={18} /></span>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-navy/45">{f.label}</dt>
                      <dd className="text-sm font-semibold text-navy">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="desc-h">
              <h2 id="desc-h" className="text-2xl">About this <em className="em">property</em></h2>
              <p className="mt-4 text-[15px] leading-relaxed text-navy/75">{l.description}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-navy/75">
                Every Kharal&apos;s listing is visited by our team and its ownership documents are checked before it goes live. Ask us for the document pack on WhatsApp before your visit.
              </p>
            </section>

            <section aria-labelledby="amen-h">
              <h2 id="amen-h" className="text-2xl">Amenities</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {l.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 rounded-soft bg-white px-4 py-3 text-sm shadow-card">
                    <Icon name="check" size={16} className="shrink-0 text-bronze" /> {a}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="loc-h">
              <h2 id="loc-h" className="text-2xl">Location</h2>
              <p className="mt-2 text-sm text-navy/60">{l.address}. Pin shows the approximate area; exact location is shared on visit.</p>
              <div className="mt-5 h-[340px] overflow-hidden rounded-card shadow-card">
                <DynamicMap listings={[l]} activeId={l.id} popups={false} zoom={14} />
              </div>
            </section>

            <section aria-label="Payment calculator" className="rounded-card bg-white p-6 shadow-card">
              <PaymentCalculator price={l.price} purpose={l.purpose} />
            </section>
          </div>

          <aside className="lg:sticky lg:top-[92px] lg:self-start" aria-label="Contact and visit">
            <ContactPanel listing={l} pageUrl={url} />
          </aside>
        </div>

        {similar.length > 0 && (
          <section aria-labelledby="sim-h" className="mt-20">
            <div className="flex items-end justify-between">
              <h2 id="sim-h" className="text-2xl md:text-3xl">Similar <em className="em">properties</em></h2>
              <Link href={`/properties/islamabad/${l.societySlug}`} className="flex items-center gap-1.5 text-sm font-semibold hover:text-bronze">More in {l.society} <Icon name="arrowRight" size={16} /></Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => <ListingCard key={s.id} listing={s} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
