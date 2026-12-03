import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Global Trade, Apparel Sourcing & Technology`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "NOEUL Enterprises",
    "clothing import export",
    "global garment sourcing",
    "apparel trade India China South Korea",
    "textile sourcing",
    "fashion retail",
    "B2B apparel trading",
    "AI and software solutions",
    "NOEUL",
    "Namaste Mart",
    "NEXPORA",
  ],
  authors: [{ name: siteConfig.founder, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Connecting the World. Creating Opportunities.`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/noeul-enterprises-logo.png",
        width: 512,
        height: 512,
        alt: `${siteConfig.name} Corporate Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Global Trade & Technology`,
    description: siteConfig.description,
    images: ["/images/noeul-enterprises-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/noeul-logo.png",
    shortcut: "/images/noeul-logo.png",
    apple: "/images/noeul-logo.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/noeul-enterprises-logo.png`,
      email: siteConfig.email,
      description: siteConfig.description,
      slogan: siteConfig.tagline,
      founder: {
        "@type": "Person",
        name: siteConfig.founder,
        jobTitle: siteConfig.role,
      },
      areaServed: ["India", "China", "South Korea", "Worldwide"],
      sameAs: [
        siteConfig.socials.youtube,
        siteConfig.socials.github,
        siteConfig.socials.instagram,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      inLanguage: ["en", "ko", "hi", "zh"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#17212D] antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 flex flex-col bg-white">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
