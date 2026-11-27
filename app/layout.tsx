
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import SidebarHeader from "@/components/SidebarHeader";

const inter = Inter({ subsets: ["latin"] });

const baseUrl = "https://www.jusfishyandbeyond.com";

const siteTitle =
  "Seafood Restaurant in Brooklyn, NY | Jus Fishy & Beyond";

const siteDescription =
  "Visit Jus Fishy & Beyond, a seafood restaurant in Brooklyn serving made-to-order Caribbean seafood, BBQ salmon and steamed snapper on Flatbush Avenue.";

const siteImage =
  "/jus-fishy-seafood-restaurant-flatbush-brooklyn.webp";

// 1. MOBILE VIEWPORT CONFIGURATION
export const viewport: Viewport = {
  themeColor: "#1B4D3E",
  width: "device-width",
  initialScale: 1,
};

// 2. MASTER SEO METADATA
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: siteTitle,
    template: "%s | Jus Fishy & Beyond",
  },

  description: siteDescription,

  alternates: {
    canonical: `${baseUrl}/`,
  },

  // OPEN GRAPH METADATA
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: `${baseUrl}/`,
    siteName: "Jus Fishy & Beyond",
    images: [
      {
        url: siteImage,
        width: 1200,
        height: 630,
        alt: "Jus Fishy & Beyond seafood restaurant storefront on Flatbush Avenue in Brooklyn",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // TWITTER METADATA
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [siteImage],
  },

  // FAVICON AND MANIFEST
  icons: {
    icon: [
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#1B4D3E",
      },
    ],
  },

  manifest: "/site.webmanifest",

  // SEARCH ENGINE DIRECTIVES
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// 3. ROOT LAYOUT
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // RESTAURANT STRUCTURED DATA
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",

    "@id": `${baseUrl}/#restaurant`,

    name: "Jus Fishy & Beyond",

    description: siteDescription,

    url: `${baseUrl}/`,

    image: `${baseUrl}${siteImage}`,

    telephone: "+1-347-442-1172",

    priceRange: "$$",

    hasMenu: `${baseUrl}/menu`,

    servesCuisine: ["Caribbean", "Seafood"],

    address: {
      "@type": "PostalAddress",
      streetAddress: "1059 Flatbush Ave",
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: "11226",
      addressCountry: "US",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.6482,
      longitude: -73.9571,
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "11:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "12:00",
        closes: "21:00",
      },
    ],

    sameAs: [
      "https://www.instagram.com/jusfishyandbeyond",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">

      <body
        className={`${inter.className} flex min-h-screen bg-[#fdfcf8] selection:bg-[#A8B475]/30`}
        suppressHydrationWarning
      >

        {/* RESTAURANT JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <SidebarHeader />

        <div className="flex-1 relative flex flex-col min-h-screen overflow-x-hidden">

          {/* DESKTOP ORDER BUTTON */}
          <div className="hidden md:block absolute top-10 right-10 z-40">
            <Link
              href="https://order.online/business/jus-fishy-and-beyond-351168"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1B4D3E] text-white px-8 py-3 rounded-none text-[10px] font-black tracking-widest uppercase hover:bg-black transition-all shadow-xl inline-block"
            >
              Order Online
            </Link>
          </div>

          {/* MAIN CONTENT AREA */}
          <main className="w-full flex-grow pb-24 md:pb-32 pt-20 md:pt-10">
            {children}
          </main>

          {/* MASTER FLOATING BAR */}
          <div className="fixed bottom-0 left-0 md:left-20 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-stone-100 px-6 md:px-10 py-5 flex justify-between items-center shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">

            {/* RESTAURANT ADDRESS */}
            <div className="flex items-center gap-4">

              <div className="hidden lg:block">
                <p className="text-[10px] font-black tracking-[0.2em] text-[#1B4D3E] uppercase font-sans">
                  Visit Us in Brooklyn
                </p>

                <p className="text-xs font-serif italic text-stone-900">
                  1059 Flatbush Ave, Brooklyn, NY 11226
                </p>
              </div>

              <div className="lg:hidden text-left">
                <p className="text-[10px] font-black tracking-widest text-[#1B4D3E] font-sans">
                  1059 FLATBUSH AVE
                </p>

                <p className="text-[9px] font-serif italic text-stone-500">
                  Brooklyn, NY
                </p>
              </div>

            </div>

            {/* AGENCY WATERMARK */}
            <div className="absolute left-1/2 -translate-x-1/2 hidden xl:block">
              <Link
                href="https://tywebstudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <p className="text-[8px] font-black tracking-[0.5em] text-[#1B4D3E]/60 group-hover:text-[#1B4D3E] transition-all uppercase font-sans">
                  MADE BY TYWEBSTUDIO.COM
                </p>
              </Link>
            </div>

            {/* RESTAURANT HOURS & DIRECTIONS */}
            <div className="flex items-center gap-4 md:gap-8">

              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                <span className="text-[10px] font-bold tracking-widest text-stone-600 uppercase font-sans">
                  Open Daily
                </span>
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=1059+Flatbush+Ave+Brooklyn+NY+11226"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white px-6 py-2.5 text-[10px] font-black tracking-widest uppercase hover:bg-[#1B4D3E] transition-all rounded-none shadow-md"
              >
                Directions
              </a>

            </div>
          </div>

        </div>
      </body>
    </html>
  );
}
