import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexCondensed = IBM_Plex_Sans_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteName = "Alindra Setya Ardana";
const siteTitle = "Alindra Setya Ardana | Presales Engineer & Technology Builder";
const siteDescription =
  "Website personal Alindra Setya Ardana, Presales Engineer yang membagikan pengalaman seputar network, security, infrastructure, RFID, automation, software, dan AI.";
const siteUrl = "https://www.alindra.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Alindra Setya Ardana",
  },
  description: siteDescription,
  keywords: [
    "Alindra Setya Ardana",
    "Alindra Presales",
    "Presales Engineer",
    "Technology Builder",
    "Enterprise Network",
    "Cybersecurity",
    "RFID",
    "Automation",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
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
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/og-cover.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  jobTitle: "Presales Engineer",
  description: siteDescription,
  image: `${siteUrl}/images/alindra-semi-formal.png`,
  knowsAbout: [
    "Enterprise Network",
    "Cybersecurity",
    "Infrastructure & Datacenter",
    "RFID & Operational Visibility",
    "Automation & System Integration",
    "Software & AI Experiments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plexSans.variable} ${plexCondensed.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <LanguageProvider>{children}</LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
