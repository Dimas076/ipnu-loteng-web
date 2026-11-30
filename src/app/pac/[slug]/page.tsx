import { MainLayout } from "@/components/layouts/MainLayout";
import { ArrowLeft, MapPin, Users, Building, Info, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

export const revalidate = 60;

export default async function PacDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const pac = await prisma.pAC.findUnique({
    where: { slug }
  });

  if (!pac) {
    notFound();
  }

  const cleanRegion = (pac.region || "").replace(/^Kec\.\s*/i, "");

  return (
    <MainLayout>
      <div className="bg-background min-h-screen pb-16 sm:pb-24">
        {/* Header Section */}
        <div className="bg-surface-container-low/70 border-b border-border/60">
          <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12 max-w-5xl">
            <Link 
              href="/pac" 
              className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              Kembali ke Direktori PAC
            </Link>
            
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-2xl border-2 border-primary/20 flex items-center justify-center font-bold shrink-0 text-primary text-2xl sm:text-3xl">
                {pac.name.replace(/^PAC\s+IPNU\s+/i, "").charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10 uppercase tracking-wide">
                    {pac.status || "Aktif"}
                  </span>
                  <span className="text-xs text-muted-foreground">Pimpinan Anak Cabang</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-3 leading-tight tracking-tight">
                  {pac.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-xs sm:text-sm font-medium">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1.5 text-primary" />
                    Kecamatan {cleanRegion || "Lombok Tengah"}
                  </div>
                  <div className="flex items-center">
                    <Building className="h-4 w-4 mr-1.5 text-primary" />
                    Wilayah PC IPNU Lombok Tengah
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 sm:px-6 mt-8 sm:mt-10 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column (Main Info) */}
            <div className="lg:col-span-8 space-y-6 sm:space-y-8">
              
              {/* Profil & Kepengurusan */}
              <div className="bg-card p-6 sm:p-8 border border-border/80 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-border/60">
                  <Info className="h-5 w-5 text-primary" />
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Profil & Kepengurusan</h2>
                </div>
                
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-6">
                  {pac.name} merupakan struktur kepengurusan Pimpinan Anak Cabang di bawah naungan PC IPNU Kabupaten Lombok Tengah yang bertugas mengkoordinasikan dan membina kader pelajar, santri, dan komisariat di wilayah Kecamatan {cleanRegion}.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 sm:p-5 rounded-xl bg-surface-container-low/70 border border-border/60">
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">
                      Ketua PAC
                    </span>
                    <p className="font-bold text-base sm:text-lg text-foreground">
                      {pac.chairman || "Sedang Dimutakhirkan"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">
                      Status Kepengurusan
                    </span>
                    <div className="flex items-center gap-1.5 text-primary font-bold text-sm sm:text-base">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{pac.status || "Aktif"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ranting & Komisariat */}
              <div className="bg-card p-6 sm:p-8 border border-border/80 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border/60">
                  <FileText className="h-5 w-5 text-primary" />
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Basis Kaderisasi</h2>
                </div>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4">
                  Struktur PAC ini menaungi <strong className="text-foreground">{pac.pr || 0} Pimpinan Ranting (Desa)</strong> dan <strong className="text-foreground">{pac.pk || 0} Pimpinan Komisariat (Sekolah/Pesantren)</strong> dengan total estimasi <strong className="text-foreground">{pac.members || 0} kader dan anggota</strong> aktif.
                </p>
                <div className="py-8 px-6 text-center border border-dashed border-border/80 rounded-xl bg-surface-container-low/40">
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Rincian nama sekolah/pesantren dan desa binaan sedang dalam proses digitalisasi oleh tim administrasi cabang.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (Metrics Summary) */}
            <div className="lg:col-span-4">
              <div className="bg-card p-6 border border-border/80 rounded-2xl shadow-sm space-y-6">
                <h3 className="text-sm font-bold pb-3 border-b border-border/60 uppercase tracking-widest text-primary">
                  Statistik Wilayah
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low/80 border border-border/40">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <Users className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-xs sm:text-sm text-foreground">Kader & Anggota</span>
                    </div>
                    <span className="text-xl sm:text-2xl font-black text-primary">{pac.members || 0}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low/80 border border-border/40">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <Building className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-xs sm:text-sm text-foreground">Pimpinan Ranting</span>
                    </div>
                    <span className="text-xl sm:text-2xl font-bold text-foreground">{pac.pr || 0}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low/80 border border-border/40">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <Building className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-xs sm:text-sm text-foreground">Komisariat</span>
                    </div>
                    <span className="text-xl sm:text-2xl font-bold text-foreground">{pac.pk || 0}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}
