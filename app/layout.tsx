import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono, Noto_Sans_SC } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CommandProvider } from "@/components/CommandProvider";
import { getAllPosts } from "@/lib/blog";
import { getAllBooks } from "@/lib/books";
import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const notoSansSc = Noto_Sans_SC({
  variable: "--font-cjk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

const siteName = "Alindra Setya Ardana";
const siteTitle = "Alindra Setya Ardana | Presales Engineer & Technology Builder";
const siteDescription =
  "Website personal Alindra Setya Ardana — hub proyek, blog catatan teknis, buku, dan profil sebagai Presales Engineer & Technology Builder.";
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
    "NDR EDR",
    "RFID",
    "AI Agent",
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
  knowsAbout: [
    "Enterprise Network",
    "Cybersecurity",
    "NDR & EDR",
    "Infrastructure & Datacenter",
    "RFID & Operational Visibility",
    "Automation & System Integration",
    "AI Agents & Software Experiments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const allPosts = getAllPosts();
  const allBooks = getAllBooks();

  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable} ${notoSansSc.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <LanguageProvider>
            <CommandProvider posts={allPosts} books={allBooks}>
              {children}
            </CommandProvider>
          </LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
