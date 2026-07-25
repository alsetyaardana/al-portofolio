import type { Metadata } from "next";
import { BukuPageClient } from "./BukuPageClient";

export const metadata: Metadata = {
  title: "Buku | Alindra Setya Ardana",
  description:
    "Kumpulan buku gratis karya Alindra Setya Ardana, Presales Engineer dan lulusan SMK. Baca dan download ebook seputar komunikasi, karier, dan pengalaman kerja.",
};

export default function BukuPage() {
  return <BukuPageClient />;
}
