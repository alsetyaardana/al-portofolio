import type { Metadata } from "next";
import { ProyekPageClient } from "./ProyekPageClient";

export const metadata: Metadata = {
  title: "Semua Proyek | Alindra Setya Ardana",
  description:
    "Daftar lengkap proyek dan eksperimen yang dikerjakan Alindra Setya Ardana, baik dalam konteks profesional maupun pribadi.",
};

export default function ProyekPage() {
  return <ProyekPageClient />;
}
