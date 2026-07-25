import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Kontak | Alindra Setya Ardana",
  description:
    "Hubungi Alindra Setya Ardana untuk diskusi profesional, kolaborasi, atau proyek independen.",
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
