"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  Calendar,
  Clock,
  User,
  Image as ImageIcon
} from "lucide-react";
import { GallerySlideshow } from "@/components/ui/GallerySlideshow";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function HeroSection({ profile }: { profile?: any }) {
  const heroImages = [
    profile?.hero_image_1 || null,
    profile?.hero_image_2 || null,
    profile?.hero_image_3 || null,
  ];

  return (
    <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 md:pt-16 md:pb-24 overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* Left Column: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col text-left max-w-2xl mx-auto lg:mx-0"
          >
            {/* Subtle Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-primary tracking-wider uppercase">
                PC IPNU Lombok Tengah
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-foreground leading-[1.15] mb-5">
              Membina Generasi,{" "}
              <span className="text-primary block sm:inline">Bergerak Riang Gembira.</span>
            </h1>

            {/* Lead Narrative */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Wadah kaderisasi intelektual, spiritual, dan sosial bagi para pelajar Nahdlatul Ulama di Lombok Tengah. Meneguhkan tradisi keaswajaan untuk melahirkan pelajar yang berilmu, mandiri, dan berakhlak mulia.
            </p>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              <Button 
                size="lg" 
                className="rounded-xl h-11 sm:h-12 px-3 sm:px-7 text-xs sm:text-base font-semibold group shadow-sm hover:shadow transition-all justify-center" 
                asChild
              >
                <Link href="/agenda">
                  <span>
                    <span className="hidden sm:inline">Lihat </span>Agenda Kegiatan
                  </span>
                  <ArrowRight className="ml-1 sm:ml-2 h-3.5 sm:h-4 w-3.5 sm:w-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-xl h-11 sm:h-12 px-3 sm:px-7 text-xs sm:text-base font-semibold border-border bg-card/60 hover:bg-muted transition-all justify-center text-foreground" 
                asChild
              >
                <Link href="/berita">
                  <span>
                    <span className="hidden sm:inline">Warta & </span>Kabar Terbaru
                  </span>
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Photographic Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 w-full mt-2 lg:mt-0"
          >
            <div className="relative">
              {/* Main Photo Frame */}
              <div className="rounded-2xl overflow-hidden border border-border shadow-lg aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] relative bg-muted group">
                {heroImages[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={heroImages[0]} 
                    alt="Kegiatan PC IPNU Lombok Tengah" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/15 via-primary/5 to-muted flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-4xl font-black text-primary/25 tracking-tighter">IPNU</span>
                    <span className="text-xs text-muted-foreground mt-2 font-medium">Lombok Tengah</span>
                  </div>
                )}
              </div>

              {/* Secondary Sub-Photo (Desktop only, subtle overlap feel) */}
              {heroImages[1] && (
                <div className="hidden sm:block absolute -bottom-5 -left-5 w-36 h-24 rounded-xl overflow-hidden border-2 border-background shadow-md bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={heroImages[1]} 
                    alt="Aktivitas Pelajar" 
                    className="w-full h-full object-cover" 
                  />
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

interface Stat { value: string; label: string; }

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="py-8 sm:py-12 bg-surface-container-low/60 border-y border-border/60">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-border/60">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center px-2 sm:px-4 py-2"
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-primary mb-1.5 leading-none">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-foreground/80 leading-snug max-w-[150px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TentangKami({ sejarahImage }: { sejarahImage?: string | null }) {
  return (
    <section className="py-14 sm:py-20 md:py-24 bg-background border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Visual Frame */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 w-full order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-border shadow-md group bg-muted">
              {sejarahImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sejarahImage}
                  alt="Sejarah IPNU Lombok Tengah"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-muted p-6 text-center">
                  <span className="text-foreground font-bold text-base">PC IPNU Lombok Tengah</span>
                  <span className="text-xs text-muted-foreground mt-1">Gedung PCNU Lt. 2 Praya</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Narrative & Tri Khidmat (Unboxed, pure editorial typography) */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col order-1 lg:order-2"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight tracking-tight">
              Mencetak Generasi Pelajar <br className="hidden sm:inline" />
              <span className="text-primary">Kritis, Mandiri, dan Berakhlak</span>
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
              Ikatan Pelajar Nahdlatul Ulama (IPNU) Kabupaten Lombok Tengah adalah badan otonom NU yang menaungi pelajar, santri, dan mahasiswa. Kami berkomitmen mengawal kaderisasi terstruktur dari tingkat komisariat sekolah hingga anak cabang di seluruh kecamatan.
            </p>

            {/* Tri Motto: Clean typography with subtle vertical accent, NO cards, NO icons, NO numbers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border/60">
              <div className="border-l-2 border-primary/40 pl-4 space-y-1">
                <h3 className="font-bold text-foreground text-sm tracking-wide">
                  Belajar
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Menuntut ilmu agama dan pengetahuan umum secara seimbang.
                </p>
              </div>

              <div className="border-l-2 border-primary/40 pl-4 space-y-1">
                <h3 className="font-bold text-foreground text-sm tracking-wide">
                  Berjuang
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Berkhidmat dengan ikhlas untuk kemaslahatan masyarakat dan bangsa.
                </p>
              </div>

              <div className="border-l-2 border-primary/40 pl-4 space-y-1">
                <h3 className="font-bold text-foreground text-sm tracking-wide">
                  Bertaqwa
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Menjaga spiritualitas dan integritas akhlakul karimah.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

const programs = [
  {
    title: "Kaderisasi dan Kepemimpinan",
    desc: "Masa Kesetiaan Anggota (Makesta) dan Latihan Kader Muda (Lakmud) untuk mencetak kader yang berintegritas dan tangguh.",
    link: "/agenda",
    badge: "Kaderisasi"
  },
  {
    title: "Kajian Aswaja dan Pesantren",
    desc: "Halaqah keislaman, kajian kitab kuning, dan penguatan moderasi beragama bagi para pelajar di era modern.",
    link: "/berita",
    badge: "Keilmuan"
  },
  {
    title: "Advokasi dan Hak Pelajar",
    desc: "Pendampingan konseling pelajar, pencegahan perundungan di sekolah, dan fasilitasi beasiswa pendidikan.",
    link: "/berita",
    badge: "Advokasi"
  },
  {
    title: "Pengembangan Minat dan Bakat",
    desc: "Pelatihan literasi digital, desain grafis, jurnalistik santri, dan keolahragaan pelajar.",
    link: "/agenda",
    badge: "Kreativitas"
  }
];

export function ProgramSection() {
  return (
    <section className="py-14 sm:py-20 md:py-24 bg-surface-container-low/40 border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
            Fokus Khidmat
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
            Program Kami
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
            Empat pilar perjuangan yang menggerakkan roda pengkaderan IPNU di seluruh wilayah Lombok Tengah.
          </p>
        </div>

        {/* 2x2 Editorial Layout (Spacious, easy to read, comfortable contrast) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {programs.map((prog, idx) => (
            <Link
              key={idx}
              href={prog.link}
              className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-card border border-border/80 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                    {prog.badge}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2.5">
                  {prog.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {prog.desc}
                </p>
              </div>

              <div className="flex items-center text-xs font-semibold text-primary pt-5 mt-4 border-t border-border/40">
                <span>Pelajari program</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

interface BeritaItem {
  id: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  image?: string | null;
  category?: string | null;
  authorName?: string | null;
  createdAt: Date | string;
}

export function KabarTerbaru({ berita }: { berita: BeritaItem[] }) {
  if (berita.length === 0) return null;

  const leadStory = berita[0];
  const sideStories = berita.slice(1, 3);

  return (
    <section className="py-14 sm:py-20 md:py-24 bg-background border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
              Publikasi & Literasi
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Kabar Terbaru
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1">
              Catatan kegiatan, warta, dan gagasan resmi PC IPNU Lombok Tengah.
            </p>
          </div>
          <Button variant="outline" className="hidden sm:inline-flex rounded-xl h-10 text-sm font-semibold border-border hover:bg-muted" asChild>
            <Link href="/berita">
              Lihat Semua Berita 
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Editorial Layout: Lead Story on Left, Side Stories on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Featured Lead Story */}
          {leadStory && (
            <div className="lg:col-span-7">
              <Link 
                href={`/berita/${leadStory.slug}`}
                className="group flex flex-col h-full rounded-2xl overflow-hidden border border-border/80 hover:border-primary/40 bg-card shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[16/10] w-full relative overflow-hidden bg-muted">
                  {leadStory.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={leadStory.image}
                      alt={leadStory.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-container">
                      <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                  )}
                  {leadStory.category && (
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-primary text-white text-[11px] font-semibold tracking-wide uppercase">
                      {leadStory.category}
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium mb-2.5">
                    <span>
                      {new Date(leadStory.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    {leadStory.authorName && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>Oleh: {leadStory.authorName}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-3">
                    {leadStory.title}
                  </h3>

                  {leadStory.excerpt && (
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                      {leadStory.excerpt}
                    </p>
                  )}

                  <div className="mt-auto pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-primary">
                    <span>Baca selengkapnya</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Side Editorial Stories */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {sideStories.map((item) => (
              <Link
                key={item.id}
                href={`/berita/${item.slug}`}
                className="group flex flex-col sm:flex-row gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-full sm:w-32 aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden bg-muted shrink-0 relative">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-container">
                      <ImageIcon className="h-6 w-6 text-muted-foreground/30" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-center flex-1">
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium mb-1.5">
                    {item.category && (
                      <span className="text-primary font-bold uppercase tracking-wide">
                        {item.category}
                      </span>
                    )}
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span>
                      {new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-2">
                    {item.title}
                  </h4>

                  <span className="text-xs font-semibold text-primary flex items-center mt-auto">
                    Baca warta
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}

            <div className="sm:hidden mt-2">
              <Button variant="outline" className="w-full h-11 text-sm font-semibold rounded-xl border-border" asChild>
                <Link href="/berita">Lihat Semua Berita</Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

interface GaleriItem {
  id: number;
  title: string;
  image: string;
}

export function GaleriSection({ photos }: { photos: GaleriItem[] }) {
  if (photos.length === 0) return null;

  const display = photos.slice(0, 3);

  return (
    <section className="py-14 sm:py-20 md:py-24 bg-surface-container-low/40">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
              Dokumentasi Aksi
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Galeri Kegiatan
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1">
              Potret pengabdian nyata kader IPNU di seluruh pelosok Lombok Tengah.
            </p>
          </div>
          <Button variant="outline" className="hidden sm:inline-flex h-10 rounded-xl text-sm font-semibold border-border hover:bg-muted" asChild>
            <Link href="/galeri">
              Lihat Semua Foto 
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {display.map((photo) => {
            const images = photo.image.split(',');
            return (
              <div
                key={photo.id}
                className="aspect-[16/10] rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow bg-muted"
              >
                <GallerySlideshow 
                  images={images} 
                  title={photo.title} 
                />
              </div>
            );
          })}
        </div>

        <div className="mt-6 sm:hidden">
          <Button variant="outline" className="w-full h-11 text-sm font-semibold rounded-xl border-border" asChild>
            <Link href="/galeri">Lihat Semua Foto</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
