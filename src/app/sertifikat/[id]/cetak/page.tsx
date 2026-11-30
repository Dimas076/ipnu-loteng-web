import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Download, Printer } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PrintButton } from './PrintButton';

export default async function CetakSertifikat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) {
    notFound();
  }

  const peserta = await prisma.peserta.findUnique({
    where: { id: parsedId },
    include: { agenda: true }
  });

  if (!peserta || peserta.status_sertifikat !== 'approved') {
    notFound();
  }

  // A simple but beautiful HTML/CSS certificate template
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-8">
      
      {/* Controls - Hidden when printing */}
      <div className="w-[1123px] max-w-full flex justify-between items-center mb-6 print:hidden px-4">
        <Link href="/sertifikat">
          <Button variant="outline" className="font-bold">Kembali</Button>
        </Link>
        <div className="flex gap-3">
          <Button 
            className="bg-primary text-white font-bold px-6"
          >
            <Printer className="w-4 h-4 mr-2" />
            Cetak / Simpan PDF
          </Button>
        </div>
      </div>
      
      <div className="w-full text-center text-sm text-slate-500 mb-4 print:hidden">
        Gunakan orientasi <strong>Landscape</strong> saat mencetak ke PDF.
      </div>

      {/* Certificate Container (A4 Landscape dimensions approx: 1123px x 794px) */}
      <div 
        className="relative bg-white shadow-2xl overflow-hidden print:shadow-none print:m-0"
        style={{ width: '1123px', height: '794px', maxWidth: '100vw' }}
      >
        {/* Certificate Border Design */}
        <div className="absolute inset-4 border-[12px] border-primary/10 rounded-sm z-0"></div>
        <div className="absolute inset-6 border-[2px] border-primary/30 rounded-sm z-0"></div>
        
        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-br-full z-0"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/10 rounded-tl-full z-0"></div>


        {/* Certificate Content */}
        <div className="relative z-20 w-full h-full flex flex-col items-center justify-center px-48 text-center pt-16">
          
          {/* Header Logos */}
          <div className="flex gap-4 mb-10 items-center justify-center">
             {peserta.agenda.sertifikat_logos && peserta.agenda.sertifikat_logos.length > 0 ? (
                peserta.agenda.sertifikat_logos.map((logo: string, idx: number) => (
                  <div key={idx} className="h-16 w-16 rounded-full flex items-center justify-center overflow-hidden">
                    <img src={logo} alt={`Logo ${idx+1}`} className="h-full w-full object-contain" />
                  </div>
                ))
             ) : (
                <div className="h-16 w-16 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/ipnu-logo.png" alt="Logo Default" className="h-full w-full object-contain" />
                </div>
             )}
          </div>
          
          <h1 className="text-[3.2rem] font-medium tracking-[0.05em] text-[#0f4d31] mb-8" style={{ fontFamily: 'serif' }}>
            PIAGAM PENGHARGAAN
          </h1>
          
          <p className="text-xl text-slate-900 font-medium mb-12">Diberikan kepada:</p>
          
          <h2 className="text-[3.5rem] font-bold text-slate-900 pb-2 mb-0 leading-none" style={{ fontFamily: 'serif', fontStyle: 'italic' }}>
            {peserta.nama_lengkap}
          </h2>
          <div className="w-full max-w-3xl border-b-[4px] border-slate-900 mb-12 mt-2"></div>
          
          <p className="text-lg text-slate-900 font-bold max-w-3xl leading-relaxed mb-auto px-4">
            Atas dedikasinya sebagai PESERTA pada kegiatan {peserta.agenda.title} Pimpinan Cabang IPNU Lombok Tengah yang diselenggarakan pada tanggal {new Date(peserta.agenda.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} di {peserta.agenda.location || 'Lombok Tengah'}.
          </p>
          
          {/* Signatures */}
          <div className="w-full max-w-4xl flex justify-between px-4 mt-16 pb-12">
            <div className="flex flex-col items-center w-52">
              <div className="w-full border-b-[2px] border-slate-900 mb-3"></div>
              <p className="font-bold text-slate-900 text-lg">{peserta.agenda.sertifikat_ketua_panitia || "Muhammad Nabil"}</p>
              <p className="text-slate-800 text-sm">Ketua Panitia</p>
            </div>
            
            <div className="flex flex-col items-center w-52">
              <div className="w-full border-b-[2px] border-slate-900 mb-3"></div>
              <p className="font-bold text-slate-900 text-lg">{peserta.agenda.sertifikat_sekretaris || "Muhammad Fatoni"}</p>
              <p className="text-slate-800 text-sm">Sekretaris Panitia</p>
            </div>

            <div className="flex flex-col items-center w-52">
              <div className="w-full border-b-[2px] border-slate-900 mb-3"></div>
              <p className="font-bold text-slate-900 text-lg">{peserta.agenda.sertifikat_ketua_pc || "Muhamad Syafari"}</p>
              <p className="text-slate-800 text-sm">Ketua PC IPNU/IPPNU</p>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Client-side print script component */}
      <PrintButton />
    </div>
  );
}
