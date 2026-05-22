import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppQuoteWidget from "../components/WhatsAppQuoteWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE = "https://projectshala.in";

export const metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "ProjectShala — Buy, Sell & Build College Projects India",
    template: "%s | ProjectShala",
  },
  description:
    "India's #1 college project marketplace. Buy final year projects for Engineering, MBA, BCA, MCA, Diploma. Sell your completed project. Get custom projects built. All branches, all universities.",
  keywords: [
    "college project",
    "college project India",
    "final year project",
    "final year project ideas",
    "buy college project",
    "buy final year project India",
    "engineering project",
    "CSE project",
    "MBA project",
    "BCA project",
    "MCA project",
    "mechanical project",
    "IoT project",
    "machine learning project",
    "sell final year project",
    "student project marketplace",
    "BE project ideas",
    "project ideas 2025-26",
    "college project Maharashtra",
    "SPPU project",
  ],
  authors: [{ name: "ProjectShala", url: BASE }],
  creator: "ProjectShala",
  publisher: "ProjectShala",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE,
    siteName: "ProjectShala",
    title: "ProjectShala — India's College Project Marketplace",
    description:
      "Buy, sell & build final year college projects. Engineering, MBA, BCA, MCA, Diploma — all branches, all universities.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ProjectShala — Buy Sell Build College Projects India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProjectShala — India's College Project Marketplace",
    description: "Buy, sell & build final year college projects. All branches, all universities.",
    images: ["/og-image.png"],
    creator: "@projectshala",
  },
  alternates: { canonical: BASE },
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
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ProjectShala",
  url: BASE,
  logo: `${BASE}/logo.png`,
  description: "India's college project marketplace — buy, sell and build final year projects.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
  sameAs: [
    "https://instagram.com/projectshala",
    "https://linkedin.com/company/projectshala",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ProjectShala",
  url: BASE,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE}/projects?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppQuoteWidget />
      </body>
    </html>
  );
}
