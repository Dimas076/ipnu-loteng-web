import { MainLayout } from "@/components/layouts/MainLayout";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Sejarah | IPNU Lombok Tengah",
  description: "Sejarah berdirinya dan perkembangan PC IPNU Lombok Tengah.",
};

export const revalidate = 60;

export default async function ProfilPage() {
  const profile = await prisma.profile.findUnique({ where: { id: 1 } });
  
  return (
    <MainLayout>
      <div className="bg-background relative overflow-hidden py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-wider uppercase mb-2">
            PC IPNU Lombok Tengah
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
            Sejarah Organisasi
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Menelusuri jejak pergerakan pelajar Nahdlatul Ulama dalam berkhidmat untuk agama, nusa, dan bangsa sejak tahun 1954.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-18 max-w-6xl">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-5 relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-sm group bg-muted">
            {profile?.sejarah_image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={profile.sejarah_image} 
                alt="Sejarah Organisasi IPNU" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="absolute inset-0 bg-primary/10 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-2xl mb-2">
                  1954
                </div>
                <p className="text-foreground font-bold text-sm">Dokumentasi Sejarah IPNU</p>
                <p className="text-xs text-muted-foreground mt-0.5">Semarang, 24 Februari 1954</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold text-primary tracking-wider uppercase block mb-1">
                Latar Belakang
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                Kelahiran dan Perjalanan IPNU
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              {profile?.sejarah_text ? (
                <p className="whitespace-pre-line">{profile.sejarah_text}</p>
              ) : (
                <>
                  <p>
                    <strong className="text-foreground font-semibold">Ikatan Pelajar Nahdlatul Ulama (IPNU)</strong> didirikan secara resmi pada tanggal <strong className="text-foreground font-semibold">24 Februari 1954</strong> (20 Jumadil Akhir 1373 H) di Semarang, Jawa Tengah. Kelahiran IPNU diprakarsai pada saat pelaksanaan Konferensi Besar Lembaga Pendidikan Ma’arif NU.
                  </p>
                  <p>
                    Sebelum IPNU didirikan, telah banyak bermunculan perkumpulan pelajar berhaluan Ahlussunnah wal Jamaah yang bersifat kedaerahan, seperti <em>Tsamrotul Mustafidin</em> (Surabaya), <em>Persano</em>, dan <em>PAMNO</em> (Malang). Keinginan kuat untuk menyatukan seluruh potensi pelajar secara nasional inilah yang mendorong tokoh-tokoh pelopor seperti <strong className="text-foreground font-semibold">M. Shufyan Cholil, H. Musthafa,</strong> dan <strong className="text-foreground font-semibold">Prof. Dr. KH. M. Tolchah Mansoer</strong> (Ketua Umum Pertama) untuk mendirikan wadah bernama IPNU.
                  </p>
                  <p>
                    Di Kabupaten Lombok Tengah, IPNU terus bergerak sebagai Badan Otonom (Banom) NU yang mengayomi dan membina pelajar, santri, serta mahasiswa putra, demi mewujudkan generasi yang berilmu, berakhlakul karimah, dan berwawasan kebangsaan yang kokoh.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
