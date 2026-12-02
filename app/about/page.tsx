import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

const title = "About Me";
const description =
  "Profil Alindra Setya Ardana, peran sebagai Presales Engineer, area pengalaman teknologi, dan informasi kontak langsung.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${title} | Alindra Setya Ardana`, description, url: "/about" },
  twitter: { card: "summary_large_image", title: `${title} | Alindra Setya Ardana`, description },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
