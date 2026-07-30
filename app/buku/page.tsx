import type { Metadata } from "next";
import { BukuPageClient } from "./BukuPageClient";

const title = "Buku";
const description =
  "Kumpulan buku gratis karya Alindra Setya Ardana, Presales Engineer dan lulusan SMK. Baca dan download ebook seputar komunikasi, karier, dan pengalaman kerja.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/buku" },
  openGraph: { title: `${title} | Alindra Setya Ardana`, description, url: "/buku" },
  twitter: { card: "summary_large_image", title: `${title} | Alindra Setya Ardana`, description },
};

export default function BukuPage() {
  return <BukuPageClient />;
}
