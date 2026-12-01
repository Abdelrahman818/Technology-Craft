import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

import "../styles/globals.css";
import "../styles/animations.css";

const manrope = Manrope({ variable: "--font-heading", subsets: ["latin"] });
const inter = Inter({ variable: "--font-body", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://technology-craft.com/#organization",
      name: "Technology Craft",
      url: "https://technology-craft.com/",
      email: "contact@technology-craft.com",
      telephone: "+201042268123",
      description:
        "A multidisciplinary technology partner providing custom software, digital services, and business IT solutions.",
      areaServed: ["Egypt", "Worldwide"],
      knowsAbout: [
        "Software development",
        "Web development",
        "Mobile applications",
        "IT infrastructure",
        "Network and CCTV systems",
        "Digital marketing",
        "UI/UX and graphic design",
      ],
      sameAs: [
        "https://web.facebook.com/profile.php?id=61565299295319",
        "https://www.instagram.com/technology_craft221/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://technology-craft.com/#website",
      url: "https://technology-craft.com/",
      name: "Technology Craft",
      publisher: { "@id": "https://technology-craft.com/#organization" },
      inLanguage: "en",
    },
  ],
};

export const metadata = {
  metadataBase: new URL("https://technology-craft.com"),

  title: {
    default: "Technology Craft | Software, IT & Digital Services",
    template: "%s | Technology Craft",
  },

  description:
    "Practical technology solutions, custom software, and reliable IT services for businesses in Egypt and worldwide.",

  applicationName: "Technology Craft",
  authors: [{ name: "Technology Craft" }],
  creator: "Technology Craft",
  publisher: "Technology Craft",
  category: "technology",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Technology Craft | Software, IT & Digital Services",
    description:
      "Practical technology solutions, custom software, and reliable IT services for businesses in Egypt and worldwide.",
    type: "website",
    siteName: "Technology Craft",
    url: "/",
    locale: "en_EG",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Technology Craft - Technology that works for your business",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Technology Craft | Software, IT & Digital Services",
    description:
      "Practical technology solutions, custom software, and reliable IT services for businesses in Egypt and worldwide.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SpeedInsights />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
