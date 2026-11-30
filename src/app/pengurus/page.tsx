import { MainLayout } from "@/components/layouts/MainLayout";
import { Badge } from "@/components/ui/badge";
import prisma from "@/lib/prisma";
import { Users, Award, Target, Compass, Sparkles, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Susunan Pengurus | IPNU Lombok Tengah",
  description: "Susunan Pengurus Cabang (PC) Ikatan Pelajar Nahdlatul Ulama (IPNU) Kabupaten Lombok Tengah.",
};

export const revalidate = 60;

export default async function PengurusPage() {
  const pengurusList = await prisma.pengurus.findMany({ orderBy: { order: "asc" } });

  const pilars = [
    {
      id: 1,
      title: "Bergerak Riang Gembira",
      description: "Menjalankan roda organisasi dengan penuh semangat, keikhlasan, dan kegembiraan guna menciptakan iklim pergerakan yang positif bagi seluruh kader."
    },
    {
      id: 2,
      title: "Rekonsiliasi, Harmoni, Solid, dan Loyal",
      description: "Menyatukan seluruh elemen pelajar NU dalam harmoni kebersamaan, membangun kesolidan, serta memupuk loyalitas kepada organisasi."
    },
    {
      id: 3,
      title: "Revitalisasi Organisasi dan Optimalisasi Kaderisasi",
      description: "Menghidupkan struktur kepengurusan hingga tingkat ranting dan mengoptimalkan sistem pengkaderan yang berkelanjutan dan terukur."
    }
  ];

  const ketua = pengurusList.filter(p => p.tier === 1);
  const wakilKetua = pengurusList.filter(p => p.tier === 2);
  const sekBen = pengurusList.filter(p => p.tier === 3);

  const divisiKeys = Array.from(new Set(sekBen.map(s => s.divisi || "Pengurus Harian")));
  const groupedSekBen = sekBen.reduce((acc, curr) => {
    const divisi = curr.divisi || "Pengurus Harian";
    if (!acc[divisi]) acc[divisi] = [];
    acc[divisi].push(curr);
    return acc;
  }, {} as Record<string, typeof sekBen>);

  return (
    <MainLayout>
      {/* Header Section */}
      <div className="bg-background relative overflow-hidden py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
            PC IPNU Lombok Tengah
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
            Susunan Pengurus Cabang
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Jajaran Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama Kabupaten Lombok Tengah Masa Khidmat 2026–2028.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20 max-w-6xl space-y-16 sm:space-y-20">

        {/* 1. KETUA CABANG (Featured Executive Profile) */}
        {ketua.length > 0 && (
          <section className="flex flex-col items-center">
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-6 block text-center">
              Pimpinan Tertinggi
            </span>
            <div className="w-full max-w-lg">
              {ketua.map(k => (
                <div 
                  key={k.id} 
                  className="bg-card rounded-2xl border border-border/80 shadow-md p-6 sm:p-8 text-center flex flex-col items-center relative overflow-hidden group hover:border-primary/50 transition-all duration-300"
                >
                  <div className="relative mb-5">
                    {k.foto ? (
                      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-primary/20 shadow-inner">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={k.foto} alt={k.nama} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="w-32 h-32 sm:w-36 sm:h-36 bg-primary/10 rounded-full border-4 border-primary/20 flex items-center justify-center text-primary">
                        <span className="text-3xl sm:text-4xl font-black">
                          {k.nama.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wider mb-2">
                    {k.jabatan}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight mb-2">
                    {k.nama}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-sm">
                    Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama Kabupaten Lombok Tengah
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. WAKIL KETUA (Badan Pengurus Harian) */}
        {wakilKetua.length > 0 && (
          <section className="space-y-6">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
                Badan Pengurus Harian
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Jajaran Wakil Ketua
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {wakilKetua.map(w => (
                <div 
                  key={w.id} 
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/40 shadow-sm hover:shadow transition-all duration-300"
                >
                  {w.foto ? (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border-2 border-primary/20 bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={w.foto} alt={w.nama} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full shrink-0 border-2 border-primary/20 bg-primary/10 flex items-center justify-center text-primary font-bold text-lg sm:text-xl">
                      {w.nama.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-primary tracking-wider uppercase block mb-1">
                      {w.jabatan}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                      {w.nama}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. DEPARTEMEN & LEMBAGA (Responsive List / Grid) */}
        {sekBen.length > 0 && (
          <section className="space-y-12">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
                Struktur Pelaksana
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Sekretariat, Keuangan & Departemen
              </h2>
            </div>

            <div className="space-y-10">
              {divisiKeys.map(divisi => (
                <div key={divisi} className="space-y-4">
                  <div className="flex items-center gap-3 pb-2 border-b border-border/60">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                      {divisi}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
                    {groupedSekBen[divisi].map(s => (
                      <div 
                        key={s.id} 
                        className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl bg-card border border-border/70 hover:border-primary/40 shadow-xs transition-all duration-200"
                      >
                        {s.foto ? (
                          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-primary/20 bg-muted">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={s.foto} alt={s.nama} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full shrink-0 border border-primary/20 bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            {s.nama.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-foreground leading-snug truncate">
                            {s.nama}
                          </h4>
                          <p className="text-[11px] font-semibold text-primary mt-0.5 truncate">
                            {s.jabatan}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {pengurusList.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm bg-card rounded-2xl border border-border p-6">
            Belum ada data pengurus yang dipublikasikan.
          </div>
        )}

        {/* 4. VISI & MISI ORGANISASI */}
        <section className="pt-10 sm:pt-16 border-t border-border/70">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
              Landasan Berkhidmat
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Visi dan Misi IPNU
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border/80 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider block mb-2">Visi Organisasi</span>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground">
                  Terbentuknya Pelajar Bertakwa dan Berakhlak
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Terbentuknya pelajar bangsa yang bertaqwa kepada Allah SWT, berilmu, berakhlak mulia, dan berwawasan kebangsaan serta bertanggung jawab atas tegak dan terlaksananya syariat Islam menurut faham Ahlussunnah wal Jama&apos;ah.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border/80 shadow-sm">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider block mb-2">Misi Organisasi</span>
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground">
                Tiga Langkah Strategis
              </h3>
              <ul className="text-muted-foreground text-sm sm:text-base leading-relaxed space-y-3">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Menghimpun dan membina pelajar Nahdlatul Ulama dalam satu wadah organisasi yang solid.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Mempersiapkan kader-kader intelektual sebagai penerus perjuangan umat dan bangsa.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Mengembangkan program kerja yang relevan dengan kebutuhan pelajar dan perkembangan zaman.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. TIGA PILAR KHIDMAT */}
        <section className="pt-10 sm:pt-16 border-t border-border/70">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-1 block">
              Arah Gerak Organisasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Tiga Pilar Khidmat 2026–2028
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pilars.map((pilar, index) => (
              <div key={pilar.id} className="bg-card rounded-2xl p-6 sm:p-7 border border-border/80 shadow-sm">
                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
                  Pilar {index + 1}
                </span>
                <h3 className="text-base sm:text-lg font-bold mb-2.5 text-foreground">
                  {pilar.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {pilar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </MainLayout>
  );
}
