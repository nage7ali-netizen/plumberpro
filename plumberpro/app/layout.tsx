import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.plumberpro.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PlumberPro — Find Licensed, Verified Plumbers Near You",
    template: "%s | PlumberPro",
  },
  description:
    "Compare verified, licensed plumbers in your area, see upfront pricing, and book a repair in minutes. Serving homeowners across the United States.",
  keywords: [
    "plumber near me",
    "find a plumber",
    "licensed plumber",
    "emergency plumbing",
    "plumbing services",
    "hire a plumber",
  ],
  authors: [{ name: "PlumberPro" }],
  creator: "PlumberPro",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "PlumberPro",
    title: "PlumberPro — Find Licensed, Verified Plumbers Near You",
    description:
      "Compare verified, licensed plumbers in your area, see upfront pricing, and book a repair in minutes.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PlumberPro — connecting homeowners with trusted plumbers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PlumberPro — Find Licensed, Verified Plumbers Near You",
    description:
      "Compare verified, licensed plumbers in your area, see upfront pricing, and book a repair in minutes.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PlumberPro",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "A marketplace connecting homeowners with licensed, verified plumbers across the United States.",
  sameAs: [
    "https://www.facebook.com/plumberpro",
    "https://www.twitter.com/plumberpro",
    "https://www.instagram.com/plumberpro",
    "https://www.linkedin.com/company/plumberpro",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-800-555-0199",
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
