import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { SiteProvider } from "@/contexts/SiteContext";
import NextTopLoader from "nextjs-toploader";
import { resolveOgImageUrl } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});



const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ipnu-loteng.vercel.app";
const defaultOgImage = resolveOgImageUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "IPNU Lombok Tengah | Belajar, Berjuang, Bertaqwa",
    template: "%s | IPNU Lombok Tengah"
  },
  description: "Portal resmi Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama (PC IPNU) Kabupaten Lombok Tengah. Pusat informasi kegiatan, direktori, dan kajian pelajar.",
  openGraph: {
    title: "IPNU Lombok Tengah",
    description: "Portal resmi Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama (PC IPNU) Kabupaten Lombok Tengah.",
    url: "/",
    siteName: "IPNU Lombok Tengah",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 675,
        alt: "PC IPNU Kabupaten Lombok Tengah",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IPNU Lombok Tengah",
    description: "Portal resmi Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama (PC IPNU) Kabupaten Lombok Tengah.",
    images: [defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-body bg-background text-foreground">
        <NextTopLoader color="#0d631b" showSpinner={false} />
        <SiteProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
