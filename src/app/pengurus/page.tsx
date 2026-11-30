import { MainLayout } from "@/components/layouts/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Susunan Pengurus | IPNU Lombok Tengah",
  description: "Susunan Pengurus Cabang (PC) Ikatan Pelajar Nahdlatul Ulama (IPNU) Kabupaten Lombok Tengah.",
};

export const revalidate = 60;

export default async function PengurusPage() {
  const pengurusList = await prisma.pengurus.findMany({ orderBy: { order: 'asc' } });
  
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
      <div className="bg-background relative overflow-hidden py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-wider uppercase mb-2">
            Pimpinan Cabang IPNU Lombok Tengah
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
            Susunan Pengurus Cabang
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Jajaran Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama Kabupaten Lombok Tengah Masa Khidmat 2026-2028.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-18 max-w-6xl space-y-12 sm:space-y-16">
        
        <div className="space-y-12 sm:space-y-14">
          
          {ketua.length > 0 && (
            <div className="flex justify-center flex-wrap gap-6">
              {ketua.map(k => (
                <div key={k.id} className="w-full max-w-xs">
                  <Card className="text-center border-border shadow-sm hover:border-primary/40 transition-colors rounded-xl overflow-hidden">
                    <CardContent className="pt-6 pb-6 px-6">
                      {k.foto ? (
                        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full mx-auto mb-4 overflow-hidden border-3 border-primary/20">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={k.foto} alt={k.nama} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-32 h-32 sm:w-36 sm:h-36 bg-primary/10 rounded-full mx-auto mb-4 border-3 border-primary/20 flex items-center justify-center">
                          <span className="text-2xl sm:text-3xl font-black text-primary tracking-wider">
                            {k.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <h3 className="font-bold text-lg sm:text-xl text-foreground mb-1">{k.nama}</h3>
                      <Badge className="bg-primary text-white border-0 font-semibold px-3 py-1 text-xs">{k.jabatan}</Badge>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}

          {wakilKetua.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {wakilKetua.map(w => (
                <Card key={w.id} className="text-center border-border shadow-sm hover:border-primary/40 transition-colors rounded-xl overflow-hidden">
                  <CardContent className="pt-6 pb-5 px-5">
                    {w.foto ? (
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-3.5 overflow-hidden border-2 border-primary/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={w.foto} alt={w.nama} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-24 h-24 sm:w-28 sm:h-28 bg-primary/10 rounded-full mx-auto mb-3.5 border-2 border-primary/20 flex items-center justify-center">
                        <span className="text-xl sm:text-2xl font-bold text-primary tracking-wider">
                          {w.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <h3 className="font-bold text-base text-foreground mb-1">{w.nama}</h3>
                    <p className="text-xs sm:text-sm font-semibold text-primary">{w.jabatan}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {sekBen.length > 0 && (
            <div className="space-y-10 sm:space-y-12">
              {divisiKeys.map(divisi => (
                <div key={divisi} className="space-y-5">
                  {divisi !== "Pengurus Harian" && (
                    <div className="text-center mb-6">
                      <span className="text-xs font-bold text-primary tracking-wider uppercase block mb-1">Bidang Lembaga</span>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {divisi}
                      </h3>
                    </div>
                  )}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                    {groupedSekBen[divisi].map(s => (
                      <Card key={s.id} className="text-center border-border shadow-sm hover:border-primary/40 transition-colors rounded-xl overflow-hidden">
                        <CardContent className="pt-5 pb-4 px-3 sm:px-4">
                          {s.foto ? (
                            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full mx-auto mb-3 overflow-hidden border-2 border-primary/15">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={s.foto} alt={s.nama} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="w-18 h-18 sm:w-20 sm:h-20 bg-primary/10 rounded-full mx-auto mb-3 border-2 border-primary/15 flex items-center justify-center">
                              <span className="text-lg font-bold text-primary">
                                {s.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                              </span>
                            </div>
                          )}
                          <h4 className="font-bold text-xs sm:text-sm text-foreground mb-1 line-clamp-2 min-h-[36px] flex items-center justify-center">
                            {s.nama}
                          </h4>
                          <p className="text-[11px] font-medium text-primary line-clamp-1">{s.jabatan}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {pengurusList.length === 0 && (
            <div className="text-center py-12 text-muted-foreground text-sm">
              Belum ada data pengurus yang dipublikasikan.
            </div>
          )}

        </div>

        <section className="pt-10 sm:pt-14 border-t border-border">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold text-primary tracking-wider uppercase block mb-1">
              Landasan Organisasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Visi dan Misi IPNU
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="bg-card rounded-xl p-6 sm:p-8 border border-border shadow-sm">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-2">Visi Organisasi</span>
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground">Terbentuknya Pelajar Bertakwa dan Berakhlak</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Terbentuknya pelajar bangsa yang bertaqwa kepada Allah SWT, berilmu, berakhlak mulia, dan berwawasan kebangsaan serta bertanggung jawab atas tegak dan terlaksananya syariat Islam menurut faham Ahlussunnah wal Jama&apos;ah.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 sm:p-8 border border-border shadow-sm">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-2">Misi Organisasi</span>
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground">Tiga Langkah Strategis</h3>
              <ul className="text-muted-foreground text-sm leading-relaxed space-y-2.5 list-disc pl-5">
                <li>Menghimpun dan membina pelajar Nahdlatul Ulama dalam satu wadah organisasi yang solid.</li>
                <li>Mempersiapkan kader-kader intelektual sebagai penerus perjuangan umat dan bangsa.</li>
                <li>Mengembangkan program kerja yang relevan dengan kebutuhan pelajar dan perkembangan zaman.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pt-10 sm:pt-14 border-t border-border">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold text-primary tracking-wider uppercase block mb-1">
              Arah Gerak Organisasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Tiga Pilar Khidmat 2026-2028
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {pilars.map((pilar, index) => (
              <div key={pilar.id} className="bg-card rounded-xl p-6 border border-border shadow-sm text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 font-black text-lg">
                  {index + 1}
                </div>
                <h3 className="text-base font-bold mb-2 text-foreground">{pilar.title}</h3>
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
