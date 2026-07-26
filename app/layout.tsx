import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Instrument_Sans,
} from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "CFD Engineer",
    "Computational Fluid Dynamics",
    "Thermal Sciences",
    "ANSYS Fluent",
    "OpenFOAM",
    "IIT Gandhinagar",
    "Battery Thermal Management",
    "Mechanical Engineering",
  ],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  email: site.email,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Gandhinagar",
  },
  jobTitle: "Computational Fluid Dynamics Engineer",
  description: site.description,
  url: site.url,
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    "Computational Fluid Dynamics",
    "Thermal Sciences",
    "ANSYS Fluent",
    "OpenFOAM",
    "Battery Thermal Management",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.variable} ${bricolage.variable} ${plexMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* Scroll reveals depend on JS; keep content visible without it */}
        <noscript>
          <style>{`.reveal,.stagger .stagger-item{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
