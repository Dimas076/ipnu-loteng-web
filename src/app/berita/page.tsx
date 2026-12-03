import type { Metadata } from "next";
import { BeritaClient } from "./BeritaClient";
import { resolveOgImageUrl } from "@/lib/seo";

const beritaOgImage = resolveOgImageUrl();

export const metadata: Metadata = {
  title: "Berita",
  description: "Kabar terbaru, liputan kegiatan, dan warta resmi PC IPNU Kabupaten Lombok Tengah.",
  openGraph: {
    title: "Berita & Warta Terkini | IPNU Lombok Tengah",
    description: "Kabar terbaru, liputan kegiatan, dan warta resmi PC IPNU Kabupaten Lombok Tengah.",
    url: "/berita",
    siteName: "IPNU Lombok Tengah",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: beritaOgImage,
        width: 1200,
        height: 675,
        alt: "Warta Berita PC IPNU Lombok Tengah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Berita & Warta Terkini | IPNU Lombok Tengah",
    description: "Kabar terbaru, liputan kegiatan, dan warta resmi PC IPNU Kabupaten Lombok Tengah.",
    images: [beritaOgImage],
  },
};

export default function BeritaPage() {
  return <BeritaClient />;
}
