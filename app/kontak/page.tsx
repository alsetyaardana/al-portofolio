import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";

const title = "Kontak";
const description =
  "Hubungi Alindra Setya Ardana untuk diskusi profesional, kolaborasi, atau proyek independen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/kontak" },
  openGraph: { title: `${title} | Alindra Setya Ardana`, description, url: "/kontak" },
  twitter: { card: "summary_large_image", title: `${title} | Alindra Setya Ardana`, description },
};

export default function KontakPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
