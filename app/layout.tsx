import type { Metadata, Viewport } from "next";
import { Libre_Baskerville, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Providers } from "@/components/Providers";
import { site } from "@/lib/data";

// FONTS — headings: Libre Baskerville, body/UI: Montserrat.
const serif = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kharal's Ventures — Verified Property, Construction & Investment in Islamabad", template: "%s | Kharal's Ventures" },
  description: "Verified homes, plots and commercial spaces in Islamabad & Rawalpindi — plus in-house construction and government contracting. Title & NOC checked on every deal.",
  keywords: ["property in Islamabad", "DHA Phase 2", "Gulberg Residencia", "Bahria Enclave", "plots for sale", "house construction Islamabad", "Kharal's Ventures"],
  openGraph: {
    type: "website",
    siteName: "Kharal's Ventures",
    locale: "en_PK",
    images: [{ url: site.ogImage, width: 1600, height: 1067, alt: "Modern home — Kharal's Ventures" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/logo/kv-monogram-navy.svg" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.legalName,
  url: site.url,
  telephone: site.phoneIntl,
  email: site.email,
  address: site.offices.map((o) => ({ "@type": "PostalAddress", streetAddress: o.address, addressLocality: "Islamabad", addressCountry: "PK" })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
