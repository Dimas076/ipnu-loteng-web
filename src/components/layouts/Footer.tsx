import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-on-primary pt-12 sm:pt-16 md:pt-20 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12 sm:mb-16">
          
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">
                Badan Otonom Nahdlatul Ulama
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-2 text-white">
                PC IPNU Lombok Tengah
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-white/80 tracking-wider uppercase mb-4">
                Belajar • Berjuang • Bertaqwa
              </p>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-sm">
                Wadah kaderisasi, keilmuan, dan pergerakan pelajar Nahdlatul Ulama di Kabupaten Lombok Tengah. Meneguhkan tradisi Ahlussunnah wal Jama&apos;ah demi melahirkan generasi yang berilmu dan berakhlakul karimah.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col space-y-2 sm:space-y-3">
              <span className="text-white/60 font-semibold tracking-wider text-xs uppercase mb-1">Navigasi</span>
              <Link href="/" className="text-white/90 hover:text-white transition-colors w-fit text-sm">Beranda</Link>
              <Link href="/sejarah" className="text-white/90 hover:text-white transition-colors w-fit text-sm">Sejarah</Link>
              <Link href="/berita" className="text-white/90 hover:text-white transition-colors w-fit text-sm">Berita</Link>
              <Link href="/agenda" className="text-white/90 hover:text-white transition-colors w-fit text-sm">Agenda</Link>
              <Link href="/sertifikat" className="text-white/90 hover:text-white transition-colors w-fit text-sm">Cek Sertifikat</Link>
            </div>
            
            <div className="flex flex-col space-y-2 sm:space-y-3">
              <span className="text-white/60 font-semibold tracking-wider text-xs uppercase mb-1">Media Sosial</span>
              <a href="https://www.instagram.com/ipnu_lomboktengah?igsh=MWRiM2x4dWE5MDdyZg==" className="text-white/90 hover:text-white transition-colors flex items-center group w-fit text-sm" target="_blank" rel="noopener noreferrer">
                Instagram <ArrowUpRight className="ml-1 h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-all" />
              </a>
              <a href="https://www.facebook.com/share/1d7RecgkWc/" className="text-white/90 hover:text-white transition-colors flex items-center group w-fit text-sm" target="_blank" rel="noopener noreferrer">
                Facebook <ArrowUpRight className="ml-1 h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-all" />
              </a>
              <a href="https://youtube.com/@ipnulomboktengah?si=WHS2CL8MZO2-0-CZ" className="text-white/90 hover:text-white transition-colors flex items-center group w-fit text-sm" target="_blank" rel="noopener noreferrer">
                YouTube <ArrowUpRight className="ml-1 h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-all" />
              </a>
            </div>

            <div className="flex flex-col space-y-3 col-span-2 sm:col-span-1 mt-2 sm:mt-0">
              <span className="text-white/60 font-semibold tracking-wider text-xs uppercase mb-1">Sekretariat</span>
              <div className="text-white/90 text-xs sm:text-sm space-y-2.5">
                <p className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/80" />
                  <span>Gedung PCNU Lombok Tengah Lt. 2, Jl. Diponegoro No. 48, Praya</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-white/80" />
                  <span>+62 812 3456 7890</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-white/80" />
                  <span>info@ipnuloteng.or.id</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 pt-6 border-t border-white/15">
          <p>&copy; {new Date().getFullYear()} Pimpinan Cabang IPNU Lombok Tengah.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Syarat dan Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
