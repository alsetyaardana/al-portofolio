import type { Metadata } from "next";
import { ProyekPageClient } from "./ProyekPageClient";

const title = "Semua Proyek";
const description =
  "Daftar lengkap proyek dan eksperimen yang dikerjakan Alindra Setya Ardana, baik dalam konteks profesional maupun pribadi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/proyek" },
  openGraph: { title: `${title} | Alindra Setya Ardana`, description, url: "/proyek" },
  twitter: { card: "summary_large_image", title: `${title} | Alindra Setya Ardana`, description },
};

export default function ProyekPage() {
  return <ProyekPageClient />;
}
