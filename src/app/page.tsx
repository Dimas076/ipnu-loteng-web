import { MainLayout } from "@/components/layouts/MainLayout";
import prisma from "@/lib/prisma";
import {
  HeroSection,
  StatsStrip,
  TentangKami,
  ProgramSection,
  KabarTerbaru,
  GaleriSection,
} from "@/components/home/HomeComponents";

export const revalidate = 60;

export default async function Home() {
  let profile = null;
  let beritaTerbaru: any[] = [];
  let galeriTerbaru: any[] = [];
  let totalPAC = 0;
  let totalPR = 0;
  let totalPK = 0;
  let totalAnggota = 0;

  try {
    const [profileData, beritaData, galeriData, statsData] = await Promise.all([
      prisma.profile.findUnique({ where: { id: 1 } }),
      prisma.berita.findMany({
        where: { status: "published" },
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.galeri.findMany({
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.pAC.aggregate({
        _count: { id: true },
        _sum: { pr: true, pk: true, members: true },
        where: { status: "Aktif" }
      }),
    ]);

    profile = profileData;
    beritaTerbaru = beritaData;
    galeriTerbaru = galeriData;

    const pacAgg = statsData as any;
    totalPAC = pacAgg?._count?.id || 0;
    totalPR = pacAgg?._sum?.pr || 0;
    totalPK = pacAgg?._sum?.pk || 0;
    totalAnggota = pacAgg?._sum?.members || 0;
  } catch (err) {
    console.error("Database tidak dapat diakses, menampilkan data default:", err);
  }

  const stats = [
    { value: totalPAC > 0 ? `${totalPAC}` : "12", label: "Pimpinan Anak Cabang" },
    { value: totalPR > 0 ? `${totalPR}` : "139", label: "Pimpinan Ranting" },
    { value: totalPK > 0 ? `${totalPK}` : "45", label: "Pimpinan Komisariat" },
    { value: totalAnggota > 0 ? `${totalAnggota}+` : "2.500+", label: "Kader dan Anggota" },
  ];

  return (
    <MainLayout>
      <HeroSection profile={profile} />
      <StatsStrip stats={stats} />
      <TentangKami sejarahImage={profile?.tentang_kami_image} />
      <ProgramSection />
      <KabarTerbaru berita={beritaTerbaru} />
      <GaleriSection photos={galeriTerbaru} />
    </MainLayout>
  );
}
